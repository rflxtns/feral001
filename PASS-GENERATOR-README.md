# Guest List Pass Card Generator

**Automatically generates 25 square guest list passes (1080x1080) with QR codes and MS Paint 90s aesthetic.**

---

## What It Does

Creates 25 ready-to-print pass cards that look like:

```
┌─────────────────────────────┐
│     TAKING MIME             │ ← Dliyut font, terrible gradient
│     RFLXTNS                 │ ← Rainbow colors
│                             │
│  ┌─────────────────────┐   │
│  │                     │   │
│  │    [QR CODE]        │   │ ← Your actual QR code
│  │                     │   │
│  └─────────────────────┘   │
│                             │
│         12/25               │ ← Pass number, huge
│                             │
│  AI GENERATED IMAGE         │ ← Yellow boxes
│  REDEEMABLE AS COLLECTIBLE  │
│  24 HOUR WINDOW             │
│  DONATIONS WELCOME          │
└─────────────────────────────┘
```

**Each pass is unique** with different:
- Background gradient colors
- Pass number (1/25 through 25/25)
- QR code (links to unique redemption URL)

---

## Prerequisites

### 1. Install Dliyut Font

**Download:**
- Search "Dliyut font download" or
- Get from font sites like dafont.com or fontsquirrel.com

**Install:**
1. Download `Dliyut.ttf`
2. Create folder: `redemption-system/fonts/`
3. Place `Dliyut.ttf` in that folder

**Path should be:**
```
redemption-system/
├── fonts/
│   └── Dliyut.ttf     ← Put it here
├── generate-passes.js
└── ...
```

**No Dliyut font?** Script will use fallback fonts (Comic Sans MS, Arial Black) - still looks good!

### 2. Generate QR Codes First

Make sure you've already run:
```bash
pnpm run generate
```

This creates the QR code PNGs that get embedded in the passes.

---

## Usage

### Generate All 25 Passes

```bash
cd redemption-system
pnpm install  # Installs canvas package
pnpm run generate-passes
```

**Output:**
Creates `./pass-cards/` folder with:
- `pass-1-of-25.png`
- `pass-2-of-25.png`
- ...
- `pass-25-of-25.png`

Each is 1080x1080px, ready to print or share digitally.

---

## Customization

Edit `generate-passes.js` to customize:

### Change Colors (Line 16-26)
```javascript
const COLORS = {
  cyan: '#00FFFF',
  magenta: '#FF00FF',
  yellow: '#FFFF00',
  lime: '#00FF00',
  red: '#FF0000',
  blue: '#0000FF',
  // Add your own colors
};
```

### Change Pass Size (Line 11)
```javascript
const PASS_SIZE = 1080; // Change to 2000 for higher res
```

### Change Bottom Text (Line 105-110)
```javascript
const bottomTexts = [
  'AI GENERATED IMAGE',
  'REDEEMABLE AS COLLECTIBLE',
  '24 HOUR WINDOW',
  'DONATIONS WELCOME',
  // Add your own text
];
```

### Change Gradient Patterns (Line 69-75)
Add more color combinations to the gradients array.

---

## Troubleshooting

**"Cannot find module 'canvas'"**
```bash
pnpm install
```

**"Dliyut.ttf not found"**
- Download Dliyut font
- Place in `./fonts/Dliyut.ttf`
- Or use fallback fonts (works fine!)

**"QR code not found"**
- Run `pnpm run generate` first to create QR codes
- Make sure `qr-codes/` folder exists with PNG files

**"Image looks weird"**
- That's the point! It's MS Paint 90s aesthetic
- Terrible gradients, wonky text = authentic

**Want different aesthetic?**
- Edit the script to change colors, fonts, layout
- Or use the passes as-is for maximum nostalgia

---

## Print Settings

**For physical cards:**
- File size: 1080x1080px (square)
- Print at: 4"x4" or 5"x5"
- Paper: Cardstock (110lb recommended)
- Finish: Matte or glossy

**For digital sharing:**
- Just send the PNG files
- Recipients show on phone at door
- 1080x1080 is perfect for Instagram too

---

## Workflow

1. **Generate QR codes:**
   ```bash
   pnpm run generate
   ```

2. **Generate pass cards:**
   ```bash
   pnpm run generate-passes
   ```

3. **Review output:**
   - Check `./pass-cards/` folder
   - Open a few PNGs to verify they look good

4. **Print or distribute:**
   - Send PNGs to VIPs via email/DM
   - Or print and hand out physical cards

5. **Track who got which pass:**
   - Use `passes.csv` to track
   - Each pass has unique code
   - When they redeem, you know which VIP it was

---

## Files Created

```
redemption-system/
├── pass-cards/              ← NEW! Generated passes
│   ├── pass-1-of-25.png
│   ├── pass-2-of-25.png
│   └── ... (25 total)
├── qr-codes/               ← From previous step
│   ├── pass-1-of-25.png
│   └── ...
├── fonts/                  ← You create this
│   └── Dliyut.ttf
└── generate-passes.js      ← The generator script
```

---

## Example Output

Each pass will have:
- ✅ Unique terrible gradient background
- ✅ "TAKING MIME" title in Dliyut font
- ✅ "RFLXTNS" subtitle
- ✅ Embedded QR code (functional)
- ✅ Pass number (1/25 through 25/25)
- ✅ All disclaimers and info
- ✅ MS Paint 90s aesthetic (stars, crude boxes, bad drop shadows)
- ✅ Square format (1080x1080px)

**Total generation time:** ~10 seconds for all 25 passes

---

## Cost

**$0** - Everything runs locally, no API calls needed.

---

## Next Steps

After generating:
1. Review all 25 passes
2. Distribute to VIPs (email PNGs or print physical)
3. Each VIP scans their unique QR code
4. QR links to your GitHub Pages site with their unique code
5. They get VIP treatment (no cover, early entry, collectible)

Simple, automated, nostalgic. 🎨
