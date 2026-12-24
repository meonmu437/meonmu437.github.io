#!/bin/sh
# 포스터 원본(posters.html)을 이미지로 굽는다: sh dev/render.sh
cd "$(dirname "$0")" || exit 1
T=$(mktemp -d)
for id in hero-day hero-night; do
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --user-data-dir="$T/p" \
    --window-size=900,1260 --virtual-time-budget=8000 --screenshot="$T/$id.png" "file://$PWD/posters.html#$id" >/dev/null 2>&1
  if command -v cwebp >/dev/null; then cwebp -quiet -q 84 "$T/$id.png" -o "../poster-$id.webp"
  else python3 -c "import sys;from PIL import Image;Image.open(sys.argv[1]).convert('RGB').save(sys.argv[2],quality=84)" "$T/$id.png" "../poster-$id.webp"; fi
done
