#!/bin/zsh
# Usage: process_video.sh <platform:ig|tt> <handle> <video_id> <url>
# Free local pipeline: yt-dlp download + info, local Whisper (word timestamps),
# frames at 2 fps + scene-change frames, contact sheets, audio loudness/onsets.
# Output: research/competitors/_downloads/deep-2026-12/<platform>_<handle>_<id>/ (git-ignored)
set -u
PLAT=$1; H=$2; ID=$3; URL=$4
ROOT="/Users/noahwillheim/Library/Application Support/Claude/scratch-workspaces/812f5c36-5b7a-454b-9f03-925008ea3b40/3155328a-2c65-4f05-9c45-72f1bb13b0e9/scratch-2026-11-09-8005dd/call-it-app/reels"
D="$ROOT/research/competitors/_downloads/deep-2026-12/${PLAT}_${H}_${ID}"
FF=~/.local/bin/ffmpeg; PY=~/.local/reeltools/bin/python
mkdir -p "$D/frames" "$D/scenes"
cd "$D"
echo "$URL" > source_url.txt
if [ ! -s video.mp4 ]; then
  ~/.local/bin/yt-dlp -q --no-warnings -f "mp4/best" --write-info-json --write-comments --extractor-args "tiktok:comment_count=60;instagram:comment_count=60" -o "video.%(ext)s" "$URL" >/dev/null 2>yt.log || true
  [ -s video.mp4 ] || { f=$(ls video.* 2>/dev/null | grep -v json | head -1); [ -n "$f" ] && $FF -loglevel error -y -i "$f" -c copy video.mp4; }
fi
[ -s video.mp4 ] || { echo "DOWNLOAD_FAILED $URL"; exit 1; }
DUR=$($FF -i video.mp4 2>&1 | grep Duration | awk '{print $2}' | tr -d ,)
echo "duration $DUR" > probe.txt; $FF -i video.mp4 2>&1 | grep -E "Stream" >> probe.txt
# audio
[ -s audio.wav ] || $FF -loglevel error -y -i video.mp4 -ac 1 -ar 16000 audio.wav
# whisper with word timestamps
if [ ! -s transcript.json ]; then
  LOCK=/private/tmp/claude-501/whisper.lock; n=0; until mkdir $LOCK 2>/dev/null; do sleep 2; n=$((n+1)); [ $n -gt 600 ] && rmdir $LOCK 2>/dev/null; done
  ~/.local/reeltools/bin/mlx_whisper audio.wav --model mlx-community/whisper-large-v3-turbo --word-timestamps True --output-format json --output-dir . --output-name transcript >/dev/null 2>&1 || true
  rmdir $LOCK 2>/dev/null
fi
$PY -I - <<'PYEOF'
import json,os
if os.path.exists('transcript.json'):
    d=json.load(open('transcript.json'))
    with open('transcript_timed.txt','w') as f:
        f.write('LANG: '+str(d.get('language'))+'\n')
        for s in d.get('segments',[]):
            f.write(f"[{s['start']:6.2f}-{s['end']:6.2f}] {s['text'].strip()}\n")
        f.write('\nWORDS:\n')
        for s in d.get('segments',[]):
            f.write(' '.join(f"{w['word'].strip()}@{w['start']:.2f}" for w in s.get('words',[]))+'\n')
PYEOF
# frames 2 fps (scaled 360 wide) + scene changes
[ -n "$(ls frames 2>/dev/null)" ] || $FF -loglevel error -y -i video.mp4 -vf "fps=2,scale=360:-2" frames/f_%04d.jpg
if [ -z "$(ls scenes 2>/dev/null)" ]; then
  $FF -loglevel error -y -i video.mp4 -vf "select='gt(scene,0.25)',showinfo,scale=360:-2" -vsync vfr scenes/s_%03d.jpg 2> scenes_info.txt
  grep -o "pts_time:[0-9.]*" scenes_info.txt | cut -d: -f2 > scene_times.txt
fi
# contact sheets: 2 fps frames, 6 cols, with timestamps, max 36 per sheet
$PY -I - <<'PYEOF'
from PIL import Image,ImageDraw
import glob,math
fs=sorted(glob.glob('frames/f_*.jpg'))
per=36
for k in range(0,len(fs),per):
    chunk=fs[k:k+per]; im0=Image.open(chunk[0]); w,h=im0.size
    cols=6; rows=math.ceil(len(chunk)/cols)
    sheet=Image.new('RGB',(cols*w,rows*(h+22)),'white'); d=ImageDraw.Draw(sheet)
    for i,f in enumerate(chunk):
        x=(i%cols)*w; y=(i//cols)*(h+22); sheet.paste(Image.open(f),(x,y+22))
        t=(k+i)*0.5; d.text((x+4,y+4),f"{t:.1f}s",fill='black')
    sheet.save(f'contact_{k//per+1:02d}.jpg',quality=80)
PYEOF
# audio loudness per 0.5s + onset density (librosa if available)
$PY -I - <<'PYEOF' 2>/dev/null
try:
    import librosa,numpy as np
    y,sr=librosa.load('audio.wav',sr=16000)
    hop=8000; rms=[float(np.sqrt(np.mean(y[i:i+hop]**2))) for i in range(0,len(y),hop)]
    tempo,_=librosa.beat.beat_track(y=y,sr=sr)
    on=librosa.onset.onset_detect(y=y,sr=sr,units='time')
    open('audio_stats.txt','w').write(f"tempo_est {float(np.atleast_1d(tempo)[0]):.0f} bpm\nonsets {len(on)} ({len(on)/max(len(y)/sr,1):.2f}/s)\nrms_per_0.5s "+' '.join(f'{20*np.log10(r+1e-6):.0f}' for r in rms)+"\n")
except Exception as e:
    open('audio_stats.txt','w').write('librosa unavailable: '+str(e))
PYEOF
# metadata summary
$PY -I - <<'PYEOF'
import json,glob
f=glob.glob('video.info.json')
if f:
    d=json.load(open(f[0]))
    keep={k:d.get(k) for k in ['id','uploader','channel','upload_date','duration','view_count','like_count','comment_count','repost_count','save_count','track','artists','description','channel_follower_count']}
    cm=d.get('comments') or []
    cm=sorted(cm,key=lambda c:-(c.get('like_count') or 0))[:40]
    keep['top_comments']=[(c.get('like_count'),(c.get('text') or '')[:200]) for c in cm]
    json.dump(keep,open('meta.json','w'),indent=1,ensure_ascii=False)
PYEOF
echo "OK $D $DUR frames=$(ls frames|wc -l|tr -d ' ') scenes=$(ls scenes|wc -l|tr -d ' ')"
