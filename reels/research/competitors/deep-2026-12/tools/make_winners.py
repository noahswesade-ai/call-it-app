# Regenerates winners.md from selection.json (+ IG metadata in data/igmeta/*.json when present)
import json,os,datetime
B=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sel=json.load(open(f'{B}/selection.json'))
meta={}
md=os.path.expanduser('/private/tmp/claude-501/s/799381766779/scratchpad/data/igmeta')
for d in [md, f'{B}/data/igmeta']:
    if os.path.isdir(d):
        for f in os.listdir(d):
            try:
                j=json.load(open(f'{d}/{f}')); meta[f[:-5]]=j
            except Exception: pass
def fmt(n):
    if n is None or n=='': return '–'
    n=int(n); return f'{n/1e6:.1f}M' if n>=1e6 else (f'{n/1e3:.1f}K' if n>=1e4 else f'{n:,}')
order=[]
for s in sel:
    k=(s['platform'],s['handle'])
    if k not in order: order.append(k)
L=['# Winning videos per competitor (Phase 2)','',
'Selection rule, applied to every account: the **top 5 by views**, plus **every genuine outlier**. An outlier is a video at **≥3× the account median**; a **breakout** is ≥10×. Every outlier is listed here, however many there are.',
'','Depth of analysis (because some accounts have 30–60 breakouts of the same template):',
'- **full** = full forensic file in `analyses/` (download, Whisper with word timings, 2 fps + scene-change frames, contact sheets, comments, every aspect). Top 5 + breakouts, up to 8 per account per platform, highest first.',
'- **light** = further breakouts (≥10×), up to 12 more per account per platform: downloaded, transcribed and contact-sheeted, then summarised in a short entry in that competitor\'s `competitor_<handle>.md`.',
'- **list** = all remaining outliers: listed here with their numbers and considered in PATTERNS.md through their captions and grid position, not individually dissected.',
'','Views: Instagram = the Reels-grid count; TikTok = play count from TikTok. Likes/comments/shares/saves: TikTok from TikTok; Instagram from yt-dlp public metadata where it returned them (Instagram hides shares/saves publicly). "×med" = views ÷ that account\'s median. Measured 24 Dec 2026.','']
for (p,h) in order:
    rows=[s for s in sel if s['platform']==p and s['handle']==h]
    med=rows[0]['median']
    L.append(f"## {'Instagram' if p=='ig' else 'TikTok'} · @{h} (median {fmt(med)}; {len(rows)} selected: {sum(r['tier']=='full' for r in rows)} full, {sum(r['tier']=='light' for r in rows)} light, {sum(r['tier']=='list' for r in rows)} listed)")
    L.append('')
    L.append('| # | Video | Views | ×med | Likes | Comments | Shares | Saves | Date | Length | Depth | Caption (start) |')
    L.append('|---|---|---|---|---|---|---|---|---|---|---|---|')
    for i,r in enumerate(rows,1):
        if p=='tt':
            L.append(f"| {i} | [{r['id']}]({r['url']}) | {fmt(r['views'])} | {r['mult']} | {fmt(r['likes'])} | {fmt(r['comments'])} | {fmt(r['shares'])} | {fmt(r['saves'])} | {r['date']} | {r['dur']} | {r['tier']} | {r['title'][:60].replace('|','/')} |")
        else:
            m=meta.get(r['id'],{})
            dt=m.get('upload_date') or ''
            if dt: dt=f'{dt[:4]}-{dt[4:6]}-{dt[6:]}'
            cap=(m.get('description') or m.get('title') or '')[:60].replace('|','/').replace('\n',' ')
            dur=f"{m['duration']:.0f}s" if m.get('duration') else '–'
            L.append(f"| {i} | [{r['id']}]({r['url']}) | {fmt(r['views'])} | {r['mult']} | {fmt(m.get('like_count'))} | {fmt(m.get('comment_count'))} | – | – | {dt or '–'} | {dur} | {r['tier']} | {cap} |")
    L.append('')
open(f'{B}/winners.md','w').write('\n'.join(L))
print('rows',len(sel),'igmeta',len(meta))
