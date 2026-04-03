# Pass Card Template Guide

## What You Have

**Location:** `redemption-system/pass-templates-svg/`

25 clean SVG templates:
- `template-1-of-25.svg` through `template-25-of-25.svg`

Each template includes:
- Hue-rotated gradient background (automatically different colors)
- Embedded QR code (functional, positioned on left side)
- Subtle noise texture
- Small pass number reference in corner

## Colors

Each template has a unique gradient via automatic hue rotation:

- Template 1: Cyan → Blue (180° → 240°)
- Template 2: Cyan-Green → Blue-Purple (194° → 254°)
- Template 3: Green → Purple (209° → 269°)
- Template 4: Yellow-Green → Purple-Pink (223° → 283°)
- Template 5: Yellow → Pink (238° → 298°)
- ... continues through full color wheel

Every pass gets a unique color automatically!

## Design Workflow

### Option 1: Figma (Recommended)

1. **Import template:**
   - File → Import → Select `template-1-of-25.svg`
   - SVG imports as a frame

2. **Add your design elements:**
   - Use right side (x: 500-1200) for text and graphics
   - Add title: "TAKING MIME" (use Dliyut font if you have it)
   - Add subtitle: "RFLXTNS"
   - Add pass number: "1/25"
   - Add black cat, clocks, keys, 13s, stars
   - Add info boxes

3. **Export:**
   - Select frame → Export → PNG
   - 2x resolution (2400x1260) for high quality
   - Or export as SVG to keep vector quality

4. **Repeat:**
   - Import next template
   - Copy/paste your design elements
   - Adjust if needed for different background colors
   - Export

### Option 2: Adobe Illustrator

1. **Open template:**
   - File → Open → `template-1-of-25.svg`

2. **Design on new layer:**
   - Create new layer above template
   - Add all your design elements
   - Lock the template layer

3. **Export:**
   - File → Export → Export As → PNG
   - High resolution (300 DPI)

4. **Next pass:**
   - Open next template
   - Copy/paste your design from first one

### Option 3: Photoshop

1. **Open SVG as Smart Object:**
   - File → Open → `template-1-of-25.svg`
   - Opens at 1200x630

2. **Add design elements:**
   - Use layers for each element
   - Text, shapes, imported graphics
   - Keep organized with layer groups

3. **Save as PSD template:**
   - Save your designed version
   - For next pass, open new template SVG
   - Drag your PSD layers onto it

4. **Export:**
   - File → Export → Export As → PNG
   - 100% or 200% scale

## Design Zones

Safe layout zones (keep content inside):

```
┌─────────────────────────────────────────────────┐
│ [Star]                        [Star] [FRI 13TH] │ ← 40px margin
│                                                  │
│  ┌──────────┐                                   │
│  │          │  TAKING MIME                      │
│  │    QR    │  RFLXTNS                          │
│  │   CODE   │                                   │
│  │          │  [Your design elements]           │
│  └──────────┘                                   │
│    1/25                                          │
│                                                  │
│ [Star]                               [Star]     │ ← 40px margin
└─────────────────────────────────────────────────┘
   ↑                                           ↑
  40px                                        40px
```

**Left side (0-480px):** QR code area
**Right side (500-1200px):** Your content
**Margins:** Keep 40px from edges

## Elements to Add

Based on your original requirements:

**Text:**
- Title: "TAKING MIME" (Dliyut font, large)
- Subtitle: "RFLXTNS"
- Pass number: "1/25", "2/25", etc.
- Info boxes:
  - "AI GENERATED IMAGE"
  - "REDEEMABLE AS COLLECTIBLE"
  - "24 HOUR WINDOW"
  - "DONATIONS WELCOME"

**Graphics:**
- Black cat silhouette (with green eyes)
- Melting clock with "13" instead of "12"
- 2-3 vintage keys
- Number "13" scattered (2-3 times)
- "FRI 13TH" text
- Stars in corners

**Style:**
- MS Paint 90s aesthetic
- Comic Sans / Dliyut fonts
- Black outlines on everything
- Yellow boxes behind text
- Crude/wonky positioning (intentional)

## Converting QR Separately

If you want the QR code as a separate file:

**Already available:** `qr-codes/pass-1-of-25.png` (350x350px)

Just drag this PNG into your design tool instead of using the embedded SVG version.

## Batch Processing

To work faster across all 25 templates:

1. Design template #1 completely
2. Save your design as reusable components/symbols
3. For templates 2-25:
   - Import template SVG
   - Drag in your saved components
   - Export
   - Repeat

**Figma:** Use components and variants
**Illustrator:** Use symbols
**Photoshop:** Use Smart Objects

## Export Settings

**For print (4" x 2.1"):**
- PNG, 300 DPI
- Color mode: CMYK (if printing) or RGB (if digital)
- File size: ~2400x1260 pixels

**For digital sharing:**
- PNG, 72-150 DPI
- Color mode: RGB
- File size: 1200x630 pixels (OpenGraph standard)

**For Instagram:**
- Same as digital (1200x630 works for posts)
- For stories: Resize to 1080x1920

## Tips

1. **Color contrast:** Each template has different background colors. Test your text/graphics visibility on all color variations.

2. **QR code safety:** Don't cover or obscure the QR code. Leave it fully scannable.

3. **Font fallback:** If you don't have Dliyut font:
   - Use Comic Sans MS (very 90s)
   - Or Impact (bold and crude)
   - Or any chunky display font

4. **Quick preview:** Open templates 1, 7, 13, 19, 25 to see full color range before designing.

5. **Stay crude:** Remember the MS Paint aesthetic - imperfect alignment and wonky angles are features, not bugs!

## File Organization

After designing, organize like this:

```
pass-cards-final/
├── pass-1-of-25.png
├── pass-2-of-25.png
└── ... (25 total)
```

Keep your source files (PSD/Figma) in a separate folder for future edits.

## Next Steps

1. Pick your design tool
2. Open `template-1-of-25.svg`
3. Add your design elements
4. Export as PNG
5. Repeat for all 25 templates
6. Distribute to VIPs
