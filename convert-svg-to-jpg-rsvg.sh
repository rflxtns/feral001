#!/bin/bash
# Convert all promoter flyer SVGs to JPG using rsvg-convert

echo "Converting promoter flyers from SVG to JPG..."

# Create output folder
mkdir -p promoter-flyers-jpg

# Convert SVGs to JPG using rsvg-convert
cd promoter-flyers-svg || exit

for file in *.svg; do
  if [ -f "$file" ]; then
    output="../promoter-flyers-jpg/${file%.svg}.jpg"
    echo "Converting $file → ${file%.svg}.jpg"

    # Convert SVG to PNG first, then to JPG for better quality
    # 1800x1200 at 300 DPI
    rsvg-convert -f png -w 1800 -h 1200 "$file" | \
      magick - -quality 95 "$output"
  fi
done

cd ..

echo ""
echo "✅ Done!"
echo "📁 SVG files: ./promoter-flyers-svg/"
echo "📁 JPG files: ./promoter-flyers-jpg/"
echo ""
echo "Ready to print!"
