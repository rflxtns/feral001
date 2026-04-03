# SVG Generation Fix Summary

## Issues Fixed

### 1. QR Code Replacement Not Working

**Problem:** Affinity Designer exports the `qr-placeholder` as a `<g>` (group) element, not a `<rect>` element.

**Solution:** Updated both generators to:
- Match `<g id="qr-placeholder">` instead of `<rect id="qr-placeholder">`
- Extract position from transform matrix
- Extract dimensions from inner `<use>` element
- Replace entire group with `<image>` element

**Files Updated:**
- `generate-from-svg.js` (pass cards)
- `generate-promoter-flyers.js` (promoter flyers)

### 2. Text Placeholders Not Being Replaced

**Problem:** Affinity Designer splits text placeholders across multiple `<text>` elements:
- `{{CODE}}` becomes: `<text>{{</text>` `<text>CODE</text>` `<text>}}</text>`
- `{{pass_NUMBER}}` becomes 5 separate elements

**Solution:** Added regex patterns to:
- Match split text element patterns
- Replace the entire sequence with single text element containing actual value
- Handle both 3-element (CODE) and 5-element (pass_NUMBER) patterns

**Files Updated:**
- `generate-from-svg.js`
- `generate-promoter-flyers.js`

## Current Status

### Pass Cards (25 variations)
- QR codes: Working
- {{CODE}} replacement: Working (4-digit codes like "RB9M")
- {{pass_NUMBER}} replacement: Working (shows "1/25", "2/25", etc.)
- Hue rotation: Working (14.4° per pass)
- Output: `pass-cards-final-svg/pass-1-of-25.svg` through `pass-25-of-25.svg`

### Promoter Flyers (20 variations)
- QR codes: Working
- {{PROMOTER_ID}} replacement: Ready (needs placeholder in design)
- Output: `promoter-flyers-svg/promoter-flyer-1A.svg` through `promoter-flyer-20A.svg`

## Usage

### Generate Pass Cards
```bash
bun run generate-from-svg
```

Requires:
- `base-design.svg` with placeholders: `{{CODE}}` and `{{pass_NUMBER}}`
- Rectangle layer named `qr-placeholder`

### Generate Promoter Flyers
```bash
bun run generate-promoter-flyers
```

Requires:
- `promoter-flyer-base.svg` with placeholder: `{{PROMOTER_ID}}`
- Rectangle layer named `qr-placeholder`

### Convert to PNG
```bash
# Pass cards
bun run convert-svg-to-png

# Promoter flyers
bun run convert-promoter-flyers
```

## Technical Details

### Affinity Designer Export Format

When you export from Affinity with placeholders like `{{CODE}}`:

```xml
<g transform="...">
    <text>{{</text>
    <text>CODE</text>
    <text>}}</text>
</g>
```

Our generator now handles this by:
1. Matching the pattern with regex
2. Replacing the middle element's content
3. Removing the `{{` and `}}` elements

### QR Placeholder Structure

Affinity exports a rectangle with ID as:

```xml
<g id="qr-placeholder" transform="matrix(1.52549,0,0,1.52549,34.1873,415.843)">
    <use xlink:href="#_Image2" x="0" y="0" width="400px" height="400px"/>
</g>
```

Our generator:
1. Finds this `<g>` element
2. Extracts position from transform matrix (values[4] and values[5])
3. Extracts dimensions from `<use>` element
4. Replaces with `<image>` element containing QR code as base64 data URI

## Next Steps

For promoter flyers, add `{{PROMOTER_ID}}` text to your design where you want the indicator (1A, 2A, etc.) to appear.
