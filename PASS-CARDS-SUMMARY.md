# Pass Cards - Complete Summary

## Generated Files

**Location:** `redemption-system/pass-cards-svg/`

All 25 pass cards generated as SVG files:
- `pass-1-of-25.svg` through `pass-25-of-25.svg`

## Dimensions

**Format:** 1200 x 630 pixels (OpenGraph / mobile friendly)
- Perfect for sharing on social media
- Optimized for mobile screens
- Works as Open Graph images

## Design Elements

### Layout
**Left Side (QR Code):**
- Functional QR code (350x350px)
- Black cat silhouette above QR
- Pass number below QR (1/25 through 25/25)

**Right Side (Info):**
- "TAKING MIME" title (Dliyut font)
- "RFLXTNS" subtitle (Dliyut font)
- Four info boxes stacked:
  - AI GENERATED IMAGE
  - REDEEMABLE AS COLLECTIBLE
  - 24 HOUR WINDOW
  - DONATIONS WELCOME

### Decorative Elements

**Symbols (positioned to avoid overlap):**
- Black cat with green eyes, whiskers, curved tail
- Melting clock (Dali-style) with "13" at top
- Two vintage keys (different sizes, rotated)
- Number "13" scattered (2 locations)
- "FRI 13TH" text
- Stars in corners

**Visual Style:**
- MS Paint 90s aesthetic
- Terrible gradients (different per pass)
- Spray paint texture overlay
- Comic Sans / Dliyut fonts
- Bright clashing colors
- Black outlines on all elements

## Font Requirements

The SVG references `../fonts/Dliyut.ttf` for the title font.

**If you don't have Dliyut font:**
- SVG will fallback to Comic Sans MS
- Still looks great with fallback fonts
- To use Dliyut: Download font and place in `redemption-system/fonts/Dliyut.ttf`

## Converting to PNG

If you need PNG instead of SVG:

### Using ImageMagick (recommended)
```bash
cd pass-cards-svg
for file in *.svg; do
  convert -density 300 "$file" "${file%.svg}.png"
done
```

### Using Inkscape
```bash
cd pass-cards-svg
for file in *.svg; do
  inkscape "$file" --export-filename="${file%.svg}.png" --export-width=1200
done
```

### Using Browser
1. Open SVG in browser
2. Right-click → "Save Image As"
3. Choose PNG format

## QR Code Tracking

Each pass card embeds a unique QR code:

**Pass 1:** Links to `?code=JS9azNCRUXIZ&promoter=HOST`
**Pass 2:** Links to `?code=TLKmy_nVYGUZ&promoter=HOST`
...and so on for all 25 passes

All guest list passes track as `promoter=HOST` in your analytics.

## Distribution

**Physical Printing:**
- Print at 4" x 2.1" (maintains 1200:630 ratio)
- Or 8" x 4.2" for larger cards
- Use cardstock (110lb recommended)
- Matte or glossy finish

**Digital Distribution:**
- Send SVG or PNG files via email/DM
- Recipients show on phone at door
- QR codes remain scannable at any size
- Perfect for Instagram posts/stories

## Color Variations

Each pass has a different gradient background:
- Pass 1, 6, 11, 16, 21: Cyan → Magenta
- Pass 2, 7, 12, 17, 22: Magenta → Yellow
- Pass 3, 8, 13, 18, 23: Yellow → Lime
- Pass 4, 9, 14, 19, 24: Lime → Cyan
- Pass 5, 10, 15, 20, 25: Red → Blue

Makes each pass visually unique!

## Usage

1. **Open SVG files** in browser to preview
2. **Share digitally** - Send to VIPs via email/DM
3. **Print physical cards** - Use PNG conversion if printer doesn't support SVG
4. **Verify QR codes** - Scan with phone to test redemption flow

## Files Created Summary

```
redemption-system/
├── qr-codes/                    ← QR code PNGs only
│   ├── pass-1-of-25.png         (31 files)
│   └── promoter-*.png
├── pass-cards-svg/              ← Full designed pass cards
│   ├── pass-1-of-25.svg         (25 SVG files)
│   └── ...
├── passes.json                  ← Database
├── passes.csv                   ← Spreadsheet
└── promoter-codes.json          ← Promoter tracking
```

## Next Steps

1. Preview pass cards in browser
2. Test QR codes by scanning
3. Distribute to VIPs
4. Set up Airtable webhook for tracking
5. Deploy redemption site to GitHub Pages
