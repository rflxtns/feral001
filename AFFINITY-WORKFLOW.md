# Affinity Designer Workflow

Perfect workflow for designing in Affinity Designer/Photo with editable text.

## Complete Workflow

### Step 1: Design in Affinity Designer

**1. Create new document:**
- Size: 1080 x 1080 pixels (square)
- Color mode: RGB
- DPI: 300 (for print quality)

**2. Design your pass card with placeholders:**

Add these text elements exactly as shown:

**For the unique code:**
```
CODE: {{CODE}}
```

**For the pass number:**
```
{{PASS_NUMBER}}
```

The script will replace:
- `{{CODE}}` → Unique 12-character code (e.g., "JS9azNCRUXIZ")
- `{{PASS_NUMBER}}` → Pass number (e.g., "1/25", "2/25", etc.)

**3. Add QR code placeholder:**
- Draw a rectangle where you want the QR code
- In the Layers panel, select the rectangle
- Right-click → rename to exactly: `qr-placeholder`
- Size it appropriately (500x500 recommended)

**4. Complete your design:**
- Add title, graphics, colors
- Black cats, clocks, keys, 13s, stars, etc.
- Info boxes and text
- Everything except the actual QR codes

### Step 2: Export from Affinity

**File → Export → SVG**

Settings:
- Format: SVG
- Preset: SVG (for export)
- Check "Set viewBox"
- Uncheck "Rasterize" (keep everything as vectors)
- Export text as: Text (not curves)

**Save as:** `base-design.svg`

Location: `/Users/mike/Documents/Personal/Programming/01-ACTIVE/313/redemption-system/`

### Step 3: Generate Pass Cards

```bash
cd redemption-system
bun run generate-from-svg
```

This creates 25 SVG files in `pass-cards-final-svg/`:
- Each with unique code replacing `{{CODE}}`
- Each with pass number replacing `{{PASS_NUMBER}}`
- Each with actual QR code embedded
- Each with different hue-rotated colors

### Step 4: Convert to PNG (Optional)

If you need PNG format:

```bash
bun run convert-svg-to-png
```

Creates PNG versions alongside the SVG files.

## Example Design Layout

Based on your image:

```
┌──────────────────────────────────────┐
│  VERY SPECIAL                        │
│  Friends of RFLXTNS                  │
│                                      │
│  ┌────────────┐  PLEASE CONSIDER    │
│  │            │  DONATING OR         │
│  │ qr-        │  PROMOTING           │
│  │ placeholder│                      │
│  │            │  FREE ENTRY          │
│  └────────────┘  CODE: {{CODE}}     │  ← Placeholder
│                                      │
│  {{PASS_NUMBER}}                     │  ← Placeholder
└──────────────────────────────────────┘
```

## Affinity Designer Tips

### Setting Element IDs

**To name the QR placeholder:**
1. Select the rectangle
2. Open Layers panel (View → Studio → Layers)
3. Double-click the layer name
4. Type: `qr-placeholder`
5. Press Enter

### Text as Text (Not Curves)

Make sure text stays editable:
- Don't convert text to curves
- Export with "Text" option, not "Curves"
- This allows the script to find and replace placeholders

### Using Artboards

If using artboards:
- Create one artboard (1080x1080)
- Design on that artboard
- Export the artboard as SVG

### Color Modes

Design in bright colors:
- The hue rotation will shift all colors
- Bright, saturated colors work best
- Test how it looks across different hues

## What Gets Modified

The script automatically changes:

1. **{{CODE}} text** → Real unique code (e.g., "JS9azNCRUXIZ")
2. **{{PASS_NUMBER}} text** → Pass number (e.g., "1/25")
3. **qr-placeholder rectangle** → Actual QR code image
4. **All colors** → Hue-rotated (different for each pass)

Everything else stays exactly as you designed it!

## Advanced: Keeping Some Colors Fixed

If you want certain elements to NOT change color:

**Option 1 - Export separately:**
1. Design elements that should stay fixed color
2. Export them as PNG
3. Import PNG back into Affinity
4. PNGs won't get hue-rotated (raster images are immune)

**Option 2 - Manual override:**
After generating, manually adjust specific colors if needed.

## Testing Your Design

**Generate just one pass for testing:**

Edit `generate-from-svg.js` temporarily:
```javascript
const TOTAL_PASSES = 1; // Change from 25 to 1
```

Run the generator, check the output, adjust design, repeat.

Change back to 25 when ready for final generation.

## File Formats

**SVG advantages:**
- Editable text (placeholders work)
- Vector quality (scales perfectly)
- Small file size
- Easy to modify

**PNG advantages:**
- Universal compatibility
- Ready for printing
- Fixed/flattened (no accidental edits)

Generate both! SVG for source files, PNG for distribution.

## Complete Command Reference

```bash
# 1. Generate QR codes (once)
bun run generate

# 2. Design in Affinity, export as base-design.svg

# 3. Generate all 25 SVG pass cards
bun run generate-from-svg

# 4. Convert to PNG (optional)
bun run convert-svg-to-png

# 5. Done! Files in pass-cards-final-svg/
```

## Troubleshooting

**Placeholders not replaced:**
- Check exact spelling: `{{CODE}}` and `{{PASS_NUMBER}}`
- Make sure exported as "Text" not "Curves"

**QR code not appearing:**
- Rectangle must be named exactly: `qr-placeholder`
- Check Layers panel for correct ID

**Colors look wrong:**
- Hue rotation affects everything
- Adjust HUE_SHIFT_PER_PASS in script if needed

**Text position wrong:**
- Design with placeholders in final position
- They'll be replaced but stay in same location

## What You Get

**Input:** 1 Affinity design with placeholders
**Output:** 25 complete pass cards
- Unique codes
- Unique QR codes
- Unique colors (hue-rotated)
- Ready to distribute

Design once, generate 25 variations automatically!
