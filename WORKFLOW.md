# Complete Workflow - Taking Mime Pass Cards

## Overview

Create 25 unique pass cards with:
- Your complete custom design (once)
- Automatic hue rotation (different color for each)
- Unique QR codes (automatically embedded)

## Step-by-Step Workflow

### Step 1: Generate QR Codes

First, generate all 25 unique QR codes:

```bash
cd redemption-system
bun run generate
```

This creates:
- `qr-codes/pass-1-of-25.png` through `pass-25-of-25.png`
- `qr-codes/promoter-*.png` (6 promoter QRs)
- `passes.json` and `passes.csv` (databases)

### Step 2: Design Your Master Template

Open and customize `master-template.svg` in your design tool:

**Design Tools:**
- Figma (recommended)
- Adobe Illustrator
- Inkscape (free)
- Any SVG editor

**Template Specs:**
- Size: 1080 x 1080 pixels (square)
- Format: SVG
- QR placeholder included (do NOT delete the `id="qr-code-placeholder"`)

**What to Add:**
- Title: "TAKING MIME" (use Dliyut font if available)
- Subtitle: "RFLXTNS"
- Pass number: "X/25" (placeholder, or leave as-is)
- Black cat silhouette (with green eyes)
- Melting clock with "13" at top
- 2-3 vintage keys
- Number "13" scattered around
- "FRI 13TH" text
- Stars in corners
- Info boxes:
  - "AI GENERATED IMAGE"
  - "REDEEMABLE AS COLLECTIBLE"
  - "24 HOUR WINDOW"
  - "DONATIONS WELCOME"

**Important:**
- Design everything EXCEPT the QR code
- Keep the QR placeholder (`id="qr-code-placeholder"`)
- Position it where you want the QR to appear
- Everything will get hue-rotated automatically

**Color Tips:**
- Use bright colors (yellow, cyan, magenta, lime, red)
- The gradient background will change color for each pass
- Your text/graphics will also shift hue (part of the MS Paint aesthetic)

### Step 3: Generate 25 Final Pass Cards

Once your master template is designed:

```bash
bun run generate-final
```

This creates:
- `pass-cards-final/pass-1-of-25.svg` through `pass-25-of-25.svg`
- Each with unique color (hue-rotated)
- Each with unique QR code embedded

**What Happens:**
1. Reads your `master-template.svg`
2. For each pass (1-25):
   - Applies hue rotation (360° / 25 = 14.4° per pass)
   - Replaces QR placeholder with actual QR for that pass
   - Saves as `pass-X-of-25.svg`

### Step 4: Convert to PNG (Optional)

If you need PNG instead of SVG:

**Using ImageMagick:**
```bash
cd pass-cards-final
for file in *.svg; do
  convert -density 300 "$file" -resize 1080x1080 "${file%.svg}.png"
done
```

**Using Inkscape:**
```bash
cd pass-cards-final
for file in *.svg; do
  inkscape "$file" --export-filename="${file%.svg}.png" --export-width=1080
done
```

**Using Figma/Illustrator:**
- Open each SVG
- Export → PNG
- 1080x1080 or 2160x2160 (2x for print)

### Step 5: Review and Distribute

1. **Preview all passes:**
   - Open a few SVGs to see color variations
   - Check that QR codes are positioned correctly
   - Verify text is readable on all background colors

2. **Test QR codes:**
   - Scan a few with your phone
   - Should link to: `https://username.github.io/taking-mime?code=XXXX&promoter=HOST`
   - Verify redemption page loads

3. **Distribute:**
   - Email/DM the pass cards to VIPs
   - Or print physical cards (see print specs below)

## Print Specifications

**For Physical Cards:**
- Size: 4" x 4" square
- Resolution: 300 DPI
- File format: PNG (2160x2160 for print quality)
- Paper: 110lb cardstock
- Finish: Matte or glossy

**For Digital Sharing:**
- Size: 1080 x 1080 pixels
- Format: PNG or SVG
- Perfect for Instagram posts
- Works on mobile screens

## Customization

### Change Colors

Edit the base gradient in `master-template.svg`:

```xml
<linearGradient id="baseGradient" x1="0%" y1="0%" x2="100%" y2="100%">
  <stop offset="0%" style="stop-color:#00FFFF;stop-opacity:1" />  <!-- Change this -->
  <stop offset="100%" style="stop-color:#FF00FF;stop-opacity:1" />  <!-- And this -->
</linearGradient>
```

### Change Hue Shift Amount

Edit `generate-from-template.js` line 11:

```javascript
const HUE_SHIFT_PER_PASS = 14.4; // Change to bigger number for more dramatic color changes
```

### Change QR Position/Size

In `master-template.svg`, adjust the QR placeholder:

```xml
<rect id="qr-code-placeholder"
      x="365"    <!-- X position -->
      y="365"    <!-- Y position -->
      width="350"  <!-- Width -->
      height="350" <!-- Height -->
      ... />
```

Then update the same values in `generate-from-template.js` (lines where it says `x="70" y="140"`, etc.)

## Troubleshooting

**QR code not appearing:**
- Make sure QR placeholder has `id="qr-code-placeholder"`
- Check that `qr-codes/pass-X-of-25.png` files exist
- Run `bun run generate` first

**Colors look wrong:**
- Hue rotation affects EVERYTHING
- If specific elements shouldn't change color, you may need to manually adjust
- Or use a PNG image overlay (won't get hue-rotated)

**Text not readable:**
- Add stroke (black outline) to text
- Increase font weight
- Use contrasting colors

**SVG not opening in design tool:**
- Try opening in browser first
- Save as PNG from browser, then import PNG

## Files Summary

```
redemption-system/
├── master-template.svg          ← YOU DESIGN THIS
├── qr-codes/                    ← Generated by `bun run generate`
│   ├── pass-1-of-25.png
│   └── ... (31 QR codes)
├── pass-cards-final/            ← Generated by `bun run generate-final`
│   ├── pass-1-of-25.svg
│   └── ... (25 pass cards)
├── passes.json                  ← Guest list database
└── promoter-codes.json          ← Promoter tracking
```

## Quick Reference Commands

```bash
# Generate QR codes (run once)
bun run generate

# Generate final pass cards (after designing master-template.svg)
bun run generate-final

# Convert SVG to PNG (optional)
cd pass-cards-final && for f in *.svg; do convert "$f" "${f%.svg}.png"; done
```

That's it! Design once, generate 25 unique passes automatically.
