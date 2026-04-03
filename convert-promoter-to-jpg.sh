#!/bin/bash
# Convert all promoter flyer SVGs to JPG and organize into folders

echo "📂 Organizing promoter flyers into SVG and JPG folders..."

# Create output folders
mkdir -p promoter-flyers-jpg

# Convert SVGs to JPG (high quality for printing)
cd promoter-flyers-svg || exit

for file in *.svg; do
  if [ -f "$file" ]; then
    output="../promoter-flyers-jpg/${file%.svg}.jpg"
    echo "Converting $file → promoter-flyers-jpg/${file%.svg}.jpg"
    # 6x4 ratio: 1800x1200 at 300 DPI for print
    # Quality 95 for high-quality JPG
    convert -density 300 "$file" -resize 1800x1200 -quality 95 "$output"
  fi
done

cd ..

echo ""
echo "✅ Done!"
echo "📁 SVG files: ./promoter-flyers-svg/"
echo "📁 JPG files: ./promoter-flyers-jpg/"
echo ""
echo "Ready to print!"
