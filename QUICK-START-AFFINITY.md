# Quick Start - Affinity Designer

Super simple 5-step process.

## Step 1: Design in Affinity

Create your pass card (1080x1080 square).

**Add these EXACT text elements:**

Where you want the 4-digit code, type:
```
{{CODE}}
```

Where you want the pass number, type:
```
{{PASS_NUMBER}}
```

**Add QR placeholder:**
1. Draw a rectangle where QR should appear
2. Open Layers panel
3. Double-click the rectangle's layer name
4. Rename to: `qr-placeholder`

**Important:** These are TEXT and LAYER NAME - not layer names for text!
- `{{CODE}}` = actual text you type
- `{{PASS_NUMBER}}` = actual text you type
- `qr-placeholder` = layer/object name for the rectangle

## Step 2: Export from Affinity

**File → Export → SVG**

Settings:
- ✅ Export text as: **Text** (NOT curves!)
- ✅ Set viewBox
- ❌ Don't rasterize

Save as: `base-design.svg`

## Step 3: Test Your SVG

```bash
bun run test-svg
```

This checks if your placeholders are in the file correctly.

Should show:
```
✅ {{CODE}} found
✅ {{PASS_NUMBER}} found
✅ qr-placeholder found
```

If any are missing, go back to step 1!

## Step 4: Generate All 25 Cards

```bash
bun run generate-from-svg
```

Creates:
- 25 SVG files in `pass-cards-final-svg/`
- Each with unique 4-digit code (e.g., "JS9A", "TLKM", etc.)
- Each with pass number ("1/25", "2/25", etc.)
- Each with real QR code
- Each with different colors (hue-rotated)

## Step 5: Convert to PNG (Optional)

```bash
bun run convert-svg-to-png
```

Done! Your 25 pass cards are ready.

## Example

**In Affinity, your text would look like:**

```
VERY SPECIAL
Friends of RFLXTNS

[Rectangle named "qr-placeholder"]

PLEASE CONSIDER DONATING

FREE ENTRY CODE: {{CODE}}

{{PASS_NUMBER}}
```

**After generation, becomes:**

```
Pass 1:  CODE: JS9A    1/25
Pass 2:  CODE: TLKM    2/25
Pass 3:  CODE: NYHU    3/25
...
```

## Troubleshooting

**"{{CODE}} NOT found"**
- You need to literally type {{CODE}} as text in Affinity
- Make sure it's text, not converted to curves
- Export with "Text" option checked

**"{{PASS_NUMBER}} NOT found"**
- Same as above - type it literally as text

**"qr-placeholder NOT found"**
- Select your rectangle in Affinity
- Look at Layers panel
- Rename the layer to exactly: qr-placeholder

**Placeholders still show in output:**
- Run `bun run test-svg` first to verify they're in the file
- Make sure you exported as SVG with text NOT converted to curves
- Check that text wasn't accidentally grouped or clipped

## Files

```
redemption-system/
├── base-design.svg              ← Export from Affinity
├── pass-cards-final-svg/        ← Generated output
│   ├── pass-1-of-25.svg
│   ├── pass-1-of-25.png (if converted)
│   └── ... (25 total)
```

## Commands Summary

```bash
# Test your SVG has placeholders
bun run test-svg

# Generate all 25 cards
bun run generate-from-svg

# Convert to PNG
bun run convert-svg-to-png
```

That's it!
