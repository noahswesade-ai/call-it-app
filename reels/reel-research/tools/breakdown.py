"""Build breakdowns/<name>.md beat sheets from meta/ (shots, analysis, motion) + notes.

  python3 tools/breakdown.py            -> writes all breakdowns, prints a compact digest
Hand-written observations live in breakdowns/_observations.md and breakdowns/_notes/<name>.md
(the latter, if present, is appended as the "Analyst notes" section and is never overwritten).
"""
import json, os, glob

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
M = os.path.join(ROOT, "meta")


def load(p, default=None):
    return json.load(open(p)) if os.path.exists(p) else default


def ocr_at(ocr, t):
    cur = []
    for e in ocr:
        if e["time"] <= t + 0.01:
            cur = e["items"]
        else:
            break
    return cur


def clean(items, maxlen=90):
    s = " / ".join(i["t"] for i in items)
    return (s[:maxlen] + "…") if len(s) > maxlen else s


def main():
    meta = load(os.path.join(M, "reels_meta.json"), {})
    digest = []
    for name, m in meta.items():
        sh = load(os.path.join(M, "shots", name + ".json"))
        an = load(os.path.join(M, "analysis", name + ".json"))
        mo = load(os.path.join(M, "motion", name + ".json"), {})
        if not sh or not an:
            continue
        tr, au, ocr = an["transcript"], an["audio"], an["ocr"]
        segs = [s for s in tr["segments"] if s["nsp"] < 0.6 and len(s["t"]) > 1]
        words = [w for w in tr["words"] if any(s["s"] - 0.1 <= w["s"] <= s["e"] + 0.1 for s in segs)]
        speech_dur = sum(s["e"] - s["s"] for s in segs)
        has_vo = len(words) >= 8 and speech_dur > 3
        wps = round(len(words) / speech_dur, 2) if has_vo and speech_dur else 0
        first_text = next((e["time"] for e in ocr if e["items"]), None)
        hook_ocr = " | ".join(dict.fromkeys(clean(e["items"], 60) for e in ocr if e["time"] <= 3 and e["items"]))
        cob = au["cuts_on_beat"]
        on_beat = f"{sum(c['on_beat'] for c in cob)}/{len(cob)}" if cob else "n/a"
        # rows: union of shot starts and VO segment starts, coalesced
        times = sorted(set([s[0] for s in sh["shots"]] + ([s["s"] for s in segs] if has_vo else [])))
        rows, last = [], -9
        for t in times:
            if t - last >= 1.0:
                rows.append(t)
                last = t
        if not has_vo and len(rows) < 6:  # silent single-shot: add rows at OCR changes
            for e in ocr:
                if e["time"] - rows[-1] >= 2.0 or all(abs(e["time"] - r) >= 2.0 for r in rows):
                    rows.append(e["time"])
            rows = sorted(set(rows))
        cut_set = set(sh["cuts"])
        lines = []
        for i, t in enumerate(rows):
            t2 = rows[i + 1] if i + 1 < len(rows) else sh["duration"]
            vo = " ".join(s["t"] for s in segs if t - 0.05 <= s["s"] < t2) if has_vo else ""
            sfx = [o for o in au["strong_onsets"] if t <= o < t2]
            shot_i = sum(1 for c in sh["cuts"] if c <= t + 0.01) + 1
            trans = "cut" if any(abs(t - c) < 0.05 for c in cut_set) else ("start" if t == 0 else "—")
            lines.append(f"| {t:.2f}–{t2:.2f} | shot {shot_i} (see contact sheet) | see Craft | {clean(ocr_at(ocr, t + 0.3))} | {vo[:160]} | {len(sfx)} hits{(' @' + ','.join(f'{x:.1f}' for x in sfx[:4])) if sfx else ''} | {trans} |")
        top = m.get("top_comments") or []
        notes_p = os.path.join(ROOT, "breakdowns", "_notes", name + ".md")
        notes = open(notes_p).read() if os.path.exists(notes_p) else "_No hand notes yet; see breakdowns/_observations.md and the contact sheets._"
        craft = []
        for label, r in mo.items():
            craft.append(f"- **{label}** ({r['window'][0]}–{r['window'][1]} s, {r['fps']} fps): camera zoom {r['camera']['total_zoom_pct']}% total, animated on {r['animated_on']}, strip `motion-strips/{name}_{label}.jpg`")
            for b in r["bursts"]:
                if "fit" in b and b["fit"]:
                    f = b["fit"]
                    craft.append(f"  - {b['start_s']} s, region {[float(v) for v in b['roi_rel']]}: {b['dur_frames']} frames ({b['dur_ms']} ms), size overshoot {b['size_overshoot_pct']}%, best bezier {f['bezier']}, best spring {f['spring']['stiffness']}/{f['spring']['damping']}")
        md = f"""# {name}

**{m['tag']}** · views (owner, 3 Dec) {m['views_given']} · likes {m['likes']} · comments {m['comments']} · shares {m['shares'] or 'n/a (Instagram hides)'} · posted {m['date']}
Link: {m['url']} · Note: {m['note']}

**Caption:** {(m['caption'] or '').strip()[:400]}

## Totals
| Length | Shots (hard cuts) | Avg shot | Voiceover | Words/sec | First on-screen text | Music tempo | Cuts on beat | Mean loudness |
|---|---|---|---|---|---|---|---|---|
| {sh['duration']:.1f} s | {sh['n_shots']} | {sh['avg_shot']} s | {tr['lang'] if has_vo else 'none (music/SFX only)'} | {wps or '—'} | {first_text if first_text is not None else '—'} s | {au['tempo']} bpm | {on_beat} | {au['mean_db']} dB |

**Hook text (OCR, 0–3 s):** {hook_ocr or '—'}

**Voiceover (local Whisper):** {(' '.join(s['t'] for s in segs) if has_vo else '— no voiceover —')[:1500]}

## Beat sheet
Visuals are in `contact-sheets/{name}_hook.jpg`, `_shots.jpg` and `_end.jpg`. "Hits" are the strongest audio onsets (likely SFX/accents).

| Time (s) | Visual | Motion | On-screen text (OCR) | Voiceover | Music/SFX | Transition |
|---|---|---|---|---|---|---|
""" + "\n".join(lines) + f"""

## Top comments (by likes)
""" + ("\n".join(f"- {c}" for c in top[:10]) if top else "- (none retrieved; TikTok/IG didn't return comments without extra access)") + """

## Craft (measured)
""" + ("\n".join(craft) if craft else "- Not measured individually; see the account's hit for the measured style.") + f"""

## Analyst notes
{notes}
"""
        open(os.path.join(ROOT, "breakdowns", name + ".md"), "w").write(md)
        digest.append(f"## {name} [{m['tag']} {m['views_given']}] {sh['duration']:.0f}s shots={sh['n_shots']} vo={'Y' if has_vo else 'N'} wps={wps} tempo={au['tempo']} beat={on_beat}\n HOOK: {hook_ocr[:220]}\n VO: {(' '.join(s['t'] for s in segs) if has_vo else '')[:420]}\n COMMENTS: {' || '.join(c[:90] for c in top[:4])}")
    open(os.path.join(ROOT, "work", "digest.txt"), "w").write("\n".join(digest))
    print(len(digest), "breakdowns written")


if __name__ == "__main__":
    main()
