"""Cut detection + contact sheets for every reel (ffmpeg only, free/local).

Usage: python3 tools/shots.py [name ...]   (names like padconsole_DfPsBNLgruM; default all)
Writes meta/shots/<name>.json and contact-sheets/<name>_{hook,end,shots}.jpg
"""
import json, os, re, subprocess, sys, glob, shutil

FF = os.path.expanduser("~/.local/bin/ffmpeg")
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REELS = os.path.join(ROOT, "reels")
WORK = os.path.join(ROOT, "work")


def run(args):
    return subprocess.run(args, capture_output=True, text=True)


def probe(path):
    err = run([FF, "-hide_banner", "-i", path]).stderr
    dur = re.search(r"Duration: (\d+):(\d+):([\d.]+)", err)
    d = int(dur[1]) * 3600 + int(dur[2]) * 60 + float(dur[3])
    fps = re.search(r"([\d.]+) fps", err)
    wh = re.search(r"Video:.*?(\d{3,4})x(\d{3,4})", err)
    return d, float(fps[1]) if fps else 30.0, (int(wh[1]), int(wh[2]))


def cuts(path, thr=0.3):
    err = run([FF, "-hide_banner", "-i", path, "-vf", f"select='gt(scene,{thr})',showinfo", "-an", "-f", "null", "-"]).stderr
    return [round(float(t), 3) for t in re.findall(r"pts_time:([\d.]+)", err)]


def grab(path, times, outdir, w=270):
    os.makedirs(outdir, exist_ok=True)
    for i, t in enumerate(times):
        run([FF, "-y", "-hide_banner", "-loglevel", "error", "-ss", f"{t:.3f}", "-i", path, "-frames:v", "1",
             "-vf", f"scale={w}:-2,drawtext=text='{t:.2f}s':x=6:y=6:fontsize=20:fontcolor=yellow:box=1:boxcolor=black@0.6",
             os.path.join(outdir, f"{i:03d}.jpg")])


def sheet(framedir, out, cols):
    n = len(glob.glob(os.path.join(framedir, "*.jpg")))
    if not n:
        return
    rows = (n + cols - 1) // cols
    run([FF, "-y", "-hide_banner", "-loglevel", "error", "-framerate", "1", "-i", os.path.join(framedir, "%03d.jpg"),
         "-vf", f"tile={cols}x{rows}:padding=4:color=white", "-frames:v", "1", "-q:v", "3", out])


def main(names):
    os.makedirs(os.path.join(ROOT, "meta", "shots"), exist_ok=True)
    for name in names:
        path = os.path.join(REELS, name + ".mp4")
        d, fps, wh = probe(path)
        c = cuts(path)
        starts = [0.0] + c
        shots = [(round(s, 3), round((starts[i + 1] if i + 1 < len(starts) else d) - s, 3)) for i, s in enumerate(starts)]
        info = dict(name=name, duration=round(d, 3), fps=fps, size=wh, cuts=c, n_shots=len(shots),
                    avg_shot=round(d / len(shots), 2), shots=shots)
        json.dump(info, open(os.path.join(ROOT, "meta", "shots", name + ".json"), "w"), indent=1)
        hook = [i * 0.25 for i in range(13)]
        end = [max(0, d - 2 + i * 0.25) for i in range(8)] + [max(0, d - 0.05)]
        # one frame per shot (middle), capped at 40 by sampling evenly
        mids = [s + l / 2 for s, l in shots]
        if len(mids) > 40:
            step = len(mids) / 40
            mids = [mids[int(i * step)] for i in range(40)]
        for tag, times, cols in (("hook", hook, 7), ("end", end, 9), ("shots", mids, 8)):
            fd = os.path.join(WORK, name, tag)
            shutil.rmtree(fd, ignore_errors=True)
            grab(path, times, fd)
            sheet(fd, os.path.join(ROOT, "contact-sheets", f"{name}_{tag}.jpg"), cols)
        print(name, f"{d:.1f}s", f"{fps}fps", wh, "shots", len(shots), "avg", info["avg_shot"])


if __name__ == "__main__":
    names = sys.argv[1:] or sorted(os.path.basename(p)[:-4] for p in glob.glob(os.path.join(REELS, "*.mp4")))
    main(names)
