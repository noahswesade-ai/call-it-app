"""Craft layer: measure motion in a reel window with OpenCV (free, local).

  ~/.local/reeltools/bin/python tools/motion.py <name> <t0> <t1> [label]

For the window it:
  * writes every native frame as a strip image  -> motion-strips/<name>_<label>.jpg
  * frame-difference curve -> holds, animated on 1s/2s
  * finds motion bursts; for each burst, the changed region (ROI) and its
    entrance curve (bbox size and centre vs. final), then fits:
      - best cubic-bezier from a library, and
      - best spring (stiffness/damping, mass 1) in Remotion's model
    reporting duration (frames + ms), overshoot %, settle time, anticipation
  * optical flow -> camera zoom / pan per frame
Results are appended to meta/motion/<name>.json (keyed by label).
"""
import json, os, subprocess, sys, math
import numpy as np
import cv2

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REELS = os.path.join(ROOT, "reels")
FF = os.path.expanduser("~/.local/bin/ffmpeg")
OUT = os.path.join(ROOT, "meta", "motion")
os.makedirs(OUT, exist_ok=True)

BEZIERS = {
    "linear": (0, 0, 1, 1),
    "ease": (0.25, 0.1, 0.25, 1),
    "easeOut": (0, 0, 0.58, 1),
    "easeOutCubic": (0.33, 1, 0.68, 1),
    "easeOutQuint": (0.22, 1, 0.36, 1),
    "easeOutExpo": (0.16, 1, 0.3, 1),
    "easeInOut": (0.42, 0, 0.58, 1),
    "easeInOutCubic": (0.65, 0, 0.35, 1),
    "easeIn": (0.42, 0, 1, 1),
    "easeOutBack": (0.34, 1.56, 0.64, 1),
    "easeOutBackSoft": (0.34, 1.3, 0.64, 1),
}


def bez(p, u):
    x1, y1, x2, y2 = p

    def bx(t):
        return 3 * (1 - t) ** 2 * t * x1 + 3 * (1 - t) * t * t * x2 + t ** 3

    def by(t):
        return 3 * (1 - t) ** 2 * t * y1 + 3 * (1 - t) * t * t * y2 + t ** 3

    lo, hi = 0.0, 1.0
    for _ in range(40):
        m = (lo + hi) / 2
        if bx(m) < u:
            lo = m
        else:
            hi = m
    return by((lo + hi) / 2)


def spring_curve(n, fps, k, c, m=1.0):
    """Remotion-style spring from 0 to 1, sampled at n frames."""
    x, v, dt = 0.0, 0.0, 1.0 / fps / 20
    out = []
    for i in range(n):
        out.append(x)
        for _ in range(20):
            a = (-k * (x - 1) - c * v) / m
            v += a * dt
            x += v * dt
    return np.array(out)


def frames(name, t0, t1):
    cap = cv2.VideoCapture(os.path.join(REELS, name + ".mp4"))
    fps = cap.get(cv2.CAP_PROP_FPS)
    cap.set(cv2.CAP_PROP_POS_MSEC, t0 * 1000)
    fr = []
    while True:
        ok, f = cap.read()
        if not ok or cap.get(cv2.CAP_PROP_POS_MSEC) > t1 * 1000 + 1:
            break
        fr.append(cv2.resize(f, (270, 480)))
    return fps, fr


def strip(name, t0, t1, label, cols=12):
    d = os.path.join(ROOT, "work", name, "strip_" + label)
    os.makedirs(d, exist_ok=True)
    for f in os.listdir(d):
        os.remove(os.path.join(d, f))
    subprocess.run([FF, "-y", "-loglevel", "error", "-ss", str(t0), "-to", str(t1), "-i", os.path.join(REELS, name + ".mp4"),
                    "-vf", "scale=144:-2,drawtext=text='%{n}':x=3:y=3:fontsize=14:fontcolor=yellow:box=1:boxcolor=black@0.6",
                    os.path.join(d, "%04d.jpg")])
    n = len(os.listdir(d))
    rows = max(1, math.ceil(n / cols))
    out = os.path.join(ROOT, "motion-strips", f"{name}_{label}.jpg")
    subprocess.run([FF, "-y", "-loglevel", "error", "-framerate", "1", "-i", os.path.join(d, "%04d.jpg"),
                    "-vf", f"tile={cols}x{rows}:padding=2:color=white", "-frames:v", "1", "-q:v", "4", out])
    return out, n


def fit(curve, fps):
    """curve: normalized progress samples from motion start to settle (0..~1)."""
    n = len(curve)
    u = np.linspace(0, 1, n)
    best_b = min(BEZIERS, key=lambda k: np.mean((np.array([bez(BEZIERS[k], x) for x in u]) - curve) ** 2))
    rmse_b = float(np.sqrt(np.mean((np.array([bez(BEZIERS[best_b], x) for x in u]) - curve) ** 2)))
    best = (9, None)
    for k in (40, 60, 80, 100, 130, 170, 220, 280, 350, 450, 600):
        for c in (6, 8, 10, 12, 15, 18, 22, 27, 33, 40):
            s = spring_curve(n + 30, fps, k, c)[:n]
            e = float(np.sqrt(np.mean((s - curve) ** 2)))
            if e < best[0]:
                best = (e, (k, c))
    return dict(bezier=best_b, bezier_rmse=round(rmse_b, 3), spring=dict(stiffness=best[1][0], damping=best[1][1], mass=1),
                spring_rmse=round(best[0], 3))


def bursts(diffs, thr):
    on = diffs > thr
    out, i = [], 0
    while i < len(on):
        if on[i]:
            j = i
            gap = 0
            while j < len(on) and (on[j] or gap < 3):
                gap = 0 if on[j] else gap + 1
                j += 1
            out.append((i, j - gap))
            i = j
        else:
            i += 1
    return out


def analyse(name, t0, t1, label):
    fps, fr = frames(name, t0, t1)
    g = [cv2.cvtColor(f, cv2.COLOR_BGR2GRAY).astype(np.float32) for f in fr]
    diffs = np.array([0.0] + [float(np.mean(np.abs(g[i] - g[i - 1]))) for i in range(1, len(g))])
    thr = max(0.35, np.percentile(diffs, 30) * 2)
    moving = diffs > thr
    # on 2s: within motion bursts, share of frames with ~zero change
    res = dict(window=[t0, t1], fps=fps, n_frames=len(fr), diff_curve=[round(float(d), 2) for d in diffs])
    bl = bursts(diffs, thr)
    ones_twos = []
    out_b = []
    for a, b in bl:
        seg = diffs[a:b + 1]
        if len(seg) >= 4:
            ones_twos.append(float(np.mean(seg < thr * 0.5)))
        # ROI = union of changed pixels across burst vs frame before burst
        ref = g[max(0, a - 1)]
        end = g[min(len(g) - 1, b + 2)]
        mask = (np.abs(end - ref) > 18).astype(np.uint8)
        mask = cv2.morphologyEx(mask, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
        mask = cv2.dilate(mask, np.ones((7, 7), np.uint8))
        nlab, lab, stats, _ = cv2.connectedComponentsWithStats(mask)
        comps = sorted(range(1, nlab), key=lambda i: -stats[i, cv2.CC_STAT_AREA])[:8]
        comps = [i for i in comps if stats[i, cv2.CC_STAT_AREA] > 150]
        if not comps:
            out_b.append(dict(frames=[a, b], start_s=round(t0 + a / fps, 3), dur_frames=b - a + 1, note="tiny"))
            continue
        for ci in comps:
            x0, y0, cw, ch = stats[ci, 0], stats[ci, 1], stats[ci, 2], stats[ci, 3]
            x1, y1 = x0 + cw - 1, y0 + ch - 1
            if cw * ch > 0.8 * 270 * 480:
                out_b.append(dict(frames=[a, b], start_s=round(t0 + a / fps, 3), dur_frames=b - a + 1, note="full-frame change (cut/transition/camera)"))
                continue
            roi = lambda im: im[y0:y1 + 1, x0:x1 + 1]
            rng = range(max(0, a - 1), min(len(g), b + 3))
            D0 = float(np.mean(np.abs(roi(ref) - roi(end)))) + 1e-6
            prog = np.array([1 - float(np.mean(np.abs(roi(g[i]) - roi(end)))) / D0 for i in rng])
            sizes, cxs, cys = [], [], []
            for i in rng:
                m = (np.abs(roi(g[i]) - roi(ref)) > 18)
                yy, xx = np.nonzero(m)
                if len(xx) > 10:
                    sizes.append(float((xx.max() - xx.min() + 1) * (yy.max() - yy.min() + 1)) ** 0.5)
                    cxs.append(float(xx.mean())); cys.append(float(yy.mean()))
                else:
                    sizes.append(0.0); cxs.append(np.nan); cys.append(np.nan)
            sizes = np.array(sizes)
            fin = float(np.median(sizes[-3:])) or 1.0
            sz = sizes / fin
            over = float(max(0.0, sz.max() - 1))
            settle = next((i for i in range(len(sz)) if np.all(np.abs(sz[i:] - 1) < 0.03)), len(sz))
            p = np.clip(prog, -0.5, 1.5)
            st = next((i for i, v in enumerate(p) if v > 0.03), 0)
            en = next((i for i, v in enumerate(p) if v > 0.97 and np.all(p[i:] > 0.9)), len(p) - 1)
            curve = p[st:en + 1]
            f = fit(curve, fps) if len(curve) >= 3 else {}
            antic = bool(p[:max(1, st + 2)].min() < -0.05)
            cy = np.array(cys); travel = float(np.nanmax(cy) - np.nanmin(cy)) / 480 * 100 if np.isfinite(cy).any() else 0
            out_b.append(dict(frames=[a, b], start_s=round(t0 + (a + st - 1) / fps, 3), roi_rel=[round(x0 / 270, 2), round(y0 / 480, 2), round(x1 / 270, 2), round(y1 / 480, 2)],
                              dur_frames=int(en - st + 1), dur_ms=int((en - st + 1) / fps * 1000), size_overshoot_pct=round(over * 100, 1),
                              size_settle_frames=int(settle), y_travel_pct_of_frame=round(travel, 1), anticipation=antic,
                              progress=[round(float(v), 2) for v in p], size=[round(float(v), 2) for v in sz], fit=f))
    res["bursts"] = out_b
    res["held_share_in_motion"] = round(float(np.mean(ones_twos)), 2) if ones_twos else None
    res["animated_on"] = "2s" if res["held_share_in_motion"] and res["held_share_in_motion"] > 0.35 else "1s"
    res["hold_frames_total"] = int(np.sum(~moving))
    # camera: optical flow zoom/pan
    cam = []
    for i in range(1, len(g)):
        fl = cv2.calcOpticalFlowFarneback(g[i - 1].astype(np.uint8), g[i].astype(np.uint8), None, 0.5, 3, 15, 3, 5, 1.2, 0)
        h, w = g[i].shape
        yy, xx = np.mgrid[0:h, 0:w]
        rx, ry = xx - w / 2, yy - h / 2
        num = np.sum(fl[..., 0] * rx + fl[..., 1] * ry)
        den = np.sum(rx * rx + ry * ry)
        zoom = num / den  # relative scale change per frame
        cam.append(dict(zoom_pct=round(float(zoom * 100), 3), dx=round(float(np.median(fl[..., 0])), 2), dy=round(float(np.median(fl[..., 1])), 2)))
    zs = [c["zoom_pct"] for c in cam]
    res["camera"] = dict(total_zoom_pct=round(float(np.sum(zs)), 1), mean_zoom_pct_per_frame=round(float(np.mean(zs)), 3) if zs else 0,
                         pan_px_total=[round(float(sum(c["dx"] for c in cam)), 1), round(float(sum(c["dy"] for c in cam)), 1)])
    res["strip"], _ = strip(name, t0, t1, label)
    p = os.path.join(OUT, name + ".json")
    allr = json.load(open(p)) if os.path.exists(p) else {}
    allr[label] = res
    json.dump(allr, open(p, "w"), indent=1)
    return res


def summary(res):
    print(f"window {res['window']} fps {res['fps']} frames {res['n_frames']} on {res['animated_on']} held_share {res['held_share_in_motion']} holds {res['hold_frames_total']} cam {res['camera']}")
    for b in res["bursts"]:
        if "fit" in b:
            ff=b['fit']; print(f"  t={b['start_s']}s roi={[float(v) for v in b['roi_rel']]} dur={b['dur_frames']}f/{b['dur_ms']}ms over={b['size_overshoot_pct']}% settle={b['size_settle_frames']}f ytravel={b['y_travel_pct_of_frame']}% antic={b['anticipation']} bez={ff.get('bezier')}({ff.get('bezier_rmse')}) spring={ff.get('spring',{}).get('stiffness')}/{ff.get('spring',{}).get('damping')}({ff.get('spring_rmse')})")
        else:
            print(f"  t={b['start_s']}s dur={b['dur_frames']}f {b.get('note')}")


if __name__ == "__main__":
    name, t0, t1 = sys.argv[1], float(sys.argv[2]), float(sys.argv[3])
    label = sys.argv[4] if len(sys.argv) > 4 else f"{t0:g}-{t1:g}"
    summary(analyse(name, t0, t1, label))
