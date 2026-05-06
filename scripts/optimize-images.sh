#!/usr/bin/env bash
set -euo pipefail

if ! command -v cwebp >/dev/null 2>&1; then
  echo "cwebp is not installed. Install libwebp-tools or skip image optimization."
  exit 0
fi

root_dir="${1:-frontend/publics/assets}"
find "$root_dir" -type f \( -iname '*.png' -o -iname '*.jpg' -o -iname '*.jpeg' \) -print0 | while IFS= read -r -d '' file; do
  output="${file%.*}.webp"
  echo "Optimizing $file -> $output"
  cwebp -q 80 "$file" -o "$output"
done
