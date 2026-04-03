#!/bin/bash
# Convert all SVG pass cards to PNG

echo "Converting SVG to PNG..."

cd pass-cards-final-svg || exit

for file in *.svg; do
  if [ -f "$file" ]; then
    output="${file%.svg}.png"
    echo "Converting $file → $output"
    convert -density 300 "$file" -resize 1080x1080 "$output"
  fi
done

echo ""
echo "✅ Done! PNG files saved in pass-cards-final-svg/"
