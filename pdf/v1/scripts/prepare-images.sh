#!/bin/bash
# ../../images の実績画像を PDF 用に軽量化して public/images/ に配置する。
# 元画像は未圧縮PNGで最大2.2MBあり、そのまま埋め込むとPDFが10MB近くになるため、
# スライド上の表示幅（最大360px）に対して十分な 1200px 幅の JPEG に変換する。
# 生成物は gitignore 済み。元画像を差し替えたら再実行すること。
set -euo pipefail

cd "$(dirname "$0")/.."
SRC=../../images
DST=public/images
mkdir -p "$DST"

for name in marketing-api ad-targeting reco-recruit doccosuum; do
  src=""
  for ext in png jpg jpeg; do
    if [ -f "$SRC/$name.$ext" ]; then
      src="$SRC/$name.$ext"
      break
    fi
  done
  if [ -z "$src" ]; then
    echo "skip: $name (元画像なし)" >&2
    continue
  fi
  sips -Z 1200 -s format jpeg -s formatOptions 82 "$src" --out "$DST/$name.jpg" >/dev/null
  printf '%-16s %s\n' "$name" "$(du -h "$DST/$name.jpg" | cut -f1)"
done
