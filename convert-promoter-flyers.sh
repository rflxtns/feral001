#!/bin/bash
# Convert all promoter flyer SVGs to PNG

echo "Converting promoter flyer SVGs to PNG..."

cd promoter-flyers-svg || exit

for file in *.svg; do
  if [ -f "$file" ]; then
    output="${file%.svg}.png"
    echo "Converting $file → $output"
    # 6x4 ratio: 1800x1200 for standard print
    convert -density 300 "$file" -resize 1800x1200 "$output"
  fi
done

echo ""
echo "✅ Done! PNG files saved in promoter-flyers-svg/"
