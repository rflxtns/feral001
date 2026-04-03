# Promoter Flyer Generator Guide

Generate 20 unique promoter flyers with tracking QR codes.

## What This Does

Creates 20 flyer variations, each with:
- Unique promoter tracking QR code
- Unique indicator ID (1A, 2A, 3A... 20A)
- Same design, different tracking

## Complete Workflow

### Step 1: Design in Affinity Designer

**Create 6x4 flyer:**
- Size: 1800 x 1200 pixels (6:4 ratio)
- Or any 6:4 ratio (1200x800, 2400x1600, etc.)
- Landscape orientation

**Add QR placeholder:**
1. Draw rectangle where QR should go
2. Rename layer to: `qr-placeholder`

**Add promoter ID indicator:**
- Type `{{PROMOTER_ID}}` where you want the ID
- Typically bottom right corner
- This becomes: 1A, 2A, 3A... 20A

**Your design might look like:**
```
┌────────────────────────────────────┐
│                                    │
│  TAKING MIME                       │
│  RFLXTNS                           │
│                                    │
│  ┌──────┐                          │
│  │  QR  │  SCAN FOR FREE ENTRY     │
│  │      │                          │
│  └──────┘                          │
│                                    │
│                          1A        │ ← {{PROMOTER_ID}}
└────────────────────────────────────┘
```

### Step 2: Export from Affinity

**File → Export → SVG**

Settings:
- Export text as: Text (NOT curves!)
- Set viewBox: ✅
- Save as: `promoter-flyer-base.svg`

### Step 3: Generate 20 Flyers

```bash
bun run generate-promoter-flyers
```

Creates 20 SVG files in `promoter-flyers-svg/`:
- `promoter-flyer-1A.svg`
- `promoter-flyer-2A.svg`
- `promoter-flyer-3A.svg`
- ...
- `promoter-flyer-20A.svg`

Each has:
- Unique QR code (tracks which promoter)
- Unique ID (1A-20A)

### Step 4: Convert to PNG

```bash
bun run convert-promoter-flyers
```

Converts all SVG to PNG for printing/sharing.

## Distribution

**Give each promoter their flyer:**
- Promoter 1 gets: `promoter-flyer-1A.png`
- Promoter 2 gets: `promoter-flyer-2A.png`
- etc.

**Each promoter:**
- Prints 25-100 copies of their flyer
- Hands them out at different locations
- You can track which promoter brought people

## Tracking

When someone scans a flyer QR:
- URL: `https://username.github.io/taking-mime?pid=LDGJF_fm`
- Airtable tracks: `PID = LDGJF_fm`
- You know: Flyer 1A brought this person

**Promoter IDs are abstract 8-character codes:**
- Not sequential (e.g., `LDGJF_fm`, `Cq0DNo-9`, `utYygGjk`)
- Hard to guess
- Check `promoter-codes.json` for mapping

**In Airtable, you'll see:**
| Email | Code | PID | ID |
|-------|------|-----|-----|
| person1@email.com | No code | LDGJF_fm | 1A |
| person2@email.com | No code | utYygGjk | 3A |
| person3@email.com | No code | LDGJF_fm | 1A |

**Analysis:**
- Count by PID field to see who brought most people
- Cross-reference with `promoter-codes.json` to see which promoter
- ID (1A, 2A) helps you know which specific batch of flyers

## Customizing IDs

Edit `generate-promoter-flyers.js` lines 16-17:

```javascript
const ID_PREFIX = ''; // Add prefix: 'P' → P1A, P2A...
const ID_SUFFIX = 'A'; // Change suffix: 'B' → 1B, 2B...
```

**Examples:**
- Default: 1A, 2A, 3A...
- With prefix 'P': P1A, P2A, P3A...
- With suffix 'B': 1B, 2B, 3B...

## QR Code Tracking

Each flyer QR links to:
- Flyer 1A: `?pid=LDGJF_fm`
- Flyer 2A: `?pid=Cq0DNo-9`
- Flyer 3A: `?pid=utYygGjk`
- etc.

**Different from guest list passes:**
- Guest list: `?cid=XXXX&pid=HOST`
- Promoter flyers: `?pid=[8-char-code]` (no code)

## Files Created

```
redemption-system/
├── promoter-flyer-base.svg      ← Your design
├── promoter-flyers-svg/         ← Generated output
│   ├── promoter-flyer-1A.svg
│   ├── promoter-flyer-1A.png
│   ├── promoter-flyer-2A.svg
│   ├── promoter-flyer-2A.png
│   └── ... (20 flyers total)
├── qr-codes/
│   ├── promoter-PROMOTER-1.png  ← QR for flyer 1A
│   ├── promoter-PROMOTER-2.png  ← QR for flyer 2A
│   └── ... (20 promoter QRs)
└── promoter-codes.json          ← Database
```

## Print Specifications

**6x4 flyer (standard postcard size):**
- Digital: 1800 x 1200 pixels
- Print: 6" x 4" at 300 DPI
- Format: PNG or PDF
- Paper: Cardstock or glossy

**Print settings:**
- Full bleed (no margins)
- CMYK color mode (for professional printing)
- RGB for home/digital

## Quick Commands

```bash
# Generate 20 flyer variations
bun run generate-promoter-flyers

# Convert to PNG
bun run convert-promoter-flyers

# Check your SVG has placeholders
bun run test-svg
```

## Troubleshooting

**"{{PROMOTER_ID}} NOT found"**
- Add the text `{{PROMOTER_ID}}` in your Affinity design
- Export as SVG with text (not curves)

**"qr-placeholder NOT found"**
- Rename your QR rectangle layer to `qr-placeholder`

**Wrong flyer count:**
- Default is 20 flyers
- Edit `TOTAL_FLYERS` in `generate-promoter-flyers.js` to change

## Example Use Cases

**Scenario 1: Street teams**
- 5 street teams each get a unique flyer
- They hand out 100 copies each
- Track which team brings most people

**Scenario 2: Venue partnerships**
- 10 partner venues each get a unique flyer
- Stack them at each venue
- Track which venue drives most attendance

**Scenario 3: Social promoters**
- 20 social media influencers
- Each posts their unique QR
- Track which influencer converts best

All trackable in your Airtable database!
