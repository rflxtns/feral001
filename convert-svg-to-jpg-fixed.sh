#!/bin/bash
# Convert all promoter flyer SVGs to JPG - preserving original dimensions

echo "Converting promoter flyers from SVG to JPG (1200x1800)..."

# Clear and recreate output folder
rm -rf promoter-flyers-jpg
mkdir -p promoter-flyers-jpg

# Convert SVGs to JPG using rsvg-convert with CORRECT dimensions
cd promoter-flyers-svg || exit

for file in *.svg; do
  if [ -f "$file" ]; then
    output="../promoter-flyers-jpg/${file%.svg}.jpg"
    echo "Converting $file → ${file%.svg}.jpg"

    # Convert SVG to PNG first, then to JPG
    # 1200x1800 (portrait, 4:6 ratio) at 300 DPI
    rsvg-convert -f png -w 1200 -h 1800 "$file" | \
      magick - -quality 95 "$output"
  fi
done

cd ..

echo ""
echo "✅ Done!"
echo "📁 SVG files: ./promoter-flyers-svg/ (1200x1800)"
echo "📁 JPG files: ./promoter-flyers-jpg/ (1200x1800)"
echo ""
echo "Ready to print!"
