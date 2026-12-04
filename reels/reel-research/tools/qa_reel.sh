#!/bin/zsh
# Final QA for rendered reels (free, local): compressor + two-pass linear loudnorm to -14 LUFS / -1 dBTP,
# then a -1.5 dB peak limiter (linear loudnorm can't hold the peak alone), then report loudness, peak, black frames, duration, and write a contact sheet of frames every 0.5 s from the MP4.
# Usage: reel-research/tools/qa_reel.sh out/T11A-NoInvite.mp4 [more.mp4 ...]   (sheets go to $QA_SHEETS or /tmp)
F=~/.local/bin/ffmpeg
SHEETS=${QA_SHEETS:-/tmp}
C="acompressor=threshold=-20dB:ratio=3:attack=5:release=120:makeup=2"
for m in "$@"; do
  n=${m:t:r}; tmp="$SHEETS/_qa_$n.mp4"
  J=$($F -hide_banner -i "$m" -af "$C,loudnorm=I=-14:TP=-1:LRA=11:print_format=json" -f null - 2>&1 | sed -n '/^{/,/^}/p')
  g(){ echo "$J" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
  $F -hide_banner -y -i "$m" -c:v copy -af "$C,loudnorm=I=-14:TP=-1:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,alimiter=limit=0.84:attack=2:release=60:level=disabled" -c:a aac -b:a 192k -ar 48000 "$tmp" 2>/dev/null && mv "$tmp" "$m"
  L=$($F -hide_banner -i "$m" -af ebur128=peak=true -f null - 2>&1 | grep -E '^\s+(I:|Peak:)' | tr -s ' ' | tr '\n' ' ')
  B=$($F -hide_banner -i "$m" -vf blackdetect=d=0.2 -an -f null - 2>&1 | grep -c black_start)
  D=$($F -i "$m" 2>&1 | grep -o 'Duration: [0-9:.]*')
  echo "$n:$L black:$B $D"
  $F -hide_banner -y -i "$m" -vf "fps=2,scale=216:384,tile=10x8" -frames:v 1 -q:v 3 "$SHEETS/${n}_sheet.jpg" 2>/dev/null
done
