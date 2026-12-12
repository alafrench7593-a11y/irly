#!/usr/bin/env bash
# Renders a composition in chunks of frames (each in a fresh browser), retrying a
# chunk that fails, then muxes the frames with the audio rendered on its own.
# usage : tools/render_chunks.sh <composition> <frames> <out.mp4>
set -u
comp=$1; total=$2; out=$3
work=out/chunks-$comp; mkdir -p "$work/frames"
browser=()
[ -n "${REMOTION_CHROME:-}" ] && browser=(--browser-executable="$REMOTION_CHROME")
step=120
for ((a = 0; a < total; a += step)); do
  b=$((a + step - 1)); ((b >= total)) && b=$((total - 1))
  if [ -f "$work/frames/f-$(printf %05d "$b").jpeg" ]; then continue; fi
  for try in 1 2 3; do
    echo "frames $a-$b (essai $try)"
    rm -rf "$work/tmp"
    npx remotion render src/index.ts "$comp" "$work/tmp" --sequence --image-format=jpeg --jpeg-quality=95 \
      --frames="$a-$b" --concurrency=3 --timeout=60000 --log=error "${browser[@]}" && {
        # Remotion numbers frames without a fixed width: give them one.
        for f in "$work"/tmp/element-*.jpeg; do n=${f##*-}; n=${n%.jpeg}; mv "$f" "$work/frames/f-$(printf %05d "$((10#$n))").jpeg"; done
        break
      }
    ((try == 3)) && { echo "échec frames $a-$b"; exit 1; }
  done
done
npx remotion render src/index.ts "$comp" "$work/audio.wav" --codec=wav --log=error "${browser[@]}" || exit 1
ffmpeg -y -loglevel error -framerate 30 -i "$work/frames/f-%05d.jpeg" -i "$work/audio.wav" \
  -c:v libx264 -crf 18 -preset slow -pix_fmt yuv420p -profile:v high -movflags +faststart \
  -c:a aac -b:a 192k -shortest "$out"
echo "ok $out"
