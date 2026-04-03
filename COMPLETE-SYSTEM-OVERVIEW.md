# Taking Mime Redemption System - Complete Overview

## All Traffic Sources

You now have **4 different ways** people can access your event page:

### 1. Guest List Passes (99 QR Codes)
**Physical passes distributed to VIPs**

**URL Format:**
```
?cid=ABCD1234abcd&pid=h7IO_uGf
```

**Tracking:**
- `cid` = Unique 12-character code (4 letters + 8 alphanumeric)
- `pid` = Host PID (same for all 99 passes - see `HOST-PID.txt`)
- Display code on pass: First 4 letters (e.g., "ABCD")

**Generated with:** `bun run generate` then `bun run generate-from-svg`

**Files:**
- QR codes: `qr-codes/pass-1-of-99.png` through `pass-99-of-99.png`
- Pass cards: `pass-cards-final-svg/pass-*-of-99.svg`
- Database: `passes.json`

---

### 2. Promoter Flyers (20 QR Codes)
**Physical flyers distributed by different promoters**

**URL Format:**
```
?pid=r17L2icB
```

**Tracking:**
- `pid` = Unique 8-character promoter ID
- No guest list code
- Each promoter gets unique PID to track their reach

**Generated with:** `bun run generate` then `bun run generate-promoter-flyers`

**Files:**
- QR codes: `qr-codes/promoter-*.png`
- Flyers: `promoter-flyers-svg/promoter-flyer-*.svg`
- Database: `promoter-codes.json`

---

### 3. Social Media Links (12 Platforms)
**Shareable URLs for different social media channels**

**URL Format:**
```
?pid=W1BHWcHv
```

**Tracking:**
- `pid` = Unique 8-character platform ID
- Track which social channel drives most traffic
- No QR code needed - just clickable links

**Platforms:**
- Instagram Story, Feed, Bio
- Twitter/X
- TikTok Bio, Video
- Facebook Post
- Discord, WhatsApp
- Email Newsletter
- Reddit
- Website/Blog

**Generated with:** `bun run generate-social-links`

**Files:**
- Database: `social-links.json`
- Copy-paste guide: `SOCIAL-MEDIA-LINKS.md`

---

### 4. Direct Traffic
**People who find the page without a tracking code**

**URL Format:**
```
(no parameters)
```

**Tracking:**
- `pid` = "direct"
- `cid` = "none"

---

## Summary of PIDs

| Source | Count | PID Pattern | Example |
|--------|-------|-------------|---------|
| Guest List | 99 | One shared PID | `h7IO_uGf` |
| Promoters | 20 | Unique per promoter | `r17L2icB`, `HGRIQMti` |
| Social Media | 12 | Unique per platform | `W1BHWcHv`, `-QSBvabn` |
| Direct | - | Always "direct" | `direct` |

**Total unique PIDs:** 33 (1 host + 20 promoters + 12 social)

---

## What Gets Tracked

### Event 1: Page Visit (Scan)
Logged immediately when page loads:
```json
{
  "cid": "ABCD1234abcd",
  "pid": "h7IO_uGf",
  "timestamp": "2026-03-13T19:00:00Z",
  "eventType": "scan"
}
```

### Event 2: Email Submission
Logged when user submits form:
```json
{
  "email": "user@example.com",
  "cid": "ABCD1234abcd",
  "pid": "h7IO_uGf",
  "timestamp": "2026-03-13T19:01:00Z",
  "eventType": "email_submission"
}
```

---

## Complete Workflow

### Step 1: Generate Everything
```bash
# Generate QR codes (guest list + promoters)
bun run generate

# Generate social media links
bun run generate-social-links

# Generate guest list pass cards
bun run generate-from-svg

# Generate promoter flyers
bun run generate-promoter-flyers

# Convert to PNG (optional)
bun run convert-svg-to-png
bun run convert-promoter-flyers
```

### Step 2: Setup GitHub Pages
1. Create repo: `taking-mime`
2. Copy `redeem-instant.html` → `index.html`
3. Update Airtable webhook URLs in `index.html`
4. Push to GitHub
5. Enable Pages in Settings

### Step 3: Update Base URL
In all generator files, change:
```javascript
const BASE_URL = 'https://YOUR-USERNAME.github.io/taking-mime';
```

To your actual URL, then regenerate all QR codes.

### Step 4: Distribute

**Guest List Passes:**
- Print/export pass cards
- Give to VIPs

**Promoter Flyers:**
- Give each promoter their unique flyer
- They print/distribute copies

**Social Media:**
- Open `SOCIAL-MEDIA-LINKS.md`
- Copy URL for each platform
- Post on Instagram, Twitter, etc.

### Step 5: Track Performance

**In Airtable:**
- Watch scans come in real-time
- See which source drives most traffic
- Track conversion rates

**Analysis Examples:**
```
Guest List: 99 scans, 85 emails (85% conversion)
Promoter 1: 45 scans, 30 emails (66% conversion)
Instagram: 120 scans, 60 emails (50% conversion)
Twitter: 80 scans, 40 emails (50% conversion)
```

---

## Files Reference

### Configuration Files
- `package.json` - Scripts
- `HOST-PID.txt` - Guest list PID reference

### Generators
- `generate-qr-codes.js` - QR codes (guest list + promoters)
- `generate-from-svg.js` - Guest list pass cards
- `generate-promoter-flyers.js` - Promoter flyers
- `generate-social-links.js` - Social media links

### Templates
- `base-design.svg` - Guest list pass template
- `promoter-flyer-base.svg` - Promoter flyer template
- `redeem-instant.html` - Redemption website

### Generated Databases
- `passes.json` - Guest list pass data
- `promoter-codes.json` - Promoter data
- `social-links.json` - Social media link data
- `passes.csv` - Spreadsheet export

### Output
- `qr-codes/` - All QR code PNGs
- `pass-cards-final-svg/` - Guest list pass SVGs
- `promoter-flyers-svg/` - Promoter flyer SVGs

### Documentation
- `GITHUB-PAGES-SETUP.md` - GitHub Pages setup
- `AIRTABLE-TRACKING-GUIDE.md` - Airtable setup
- `TRACKING-FLOW.md` - How tracking works
- `SOCIAL-MEDIA-LINKS.md` - Copy-paste social links
- `PROMOTER-FLYER-GUIDE.md` - Promoter flyer guide
- `COMPLETE-SYSTEM-OVERVIEW.md` - This file

---

## Quick Commands

```bash
# Generate everything
bun run generate && bun run generate-social-links

# Generate pass designs
bun run generate-from-svg
bun run generate-promoter-flyers

# Convert to PNG
bun run convert-svg-to-png
bun run convert-promoter-flyers

# Inspect SVG
bun inspect-svg.js ./base-design.svg
```

---

## Example Airtable Analysis

### Scans Table
| Timestamp | CID | PID | EventType |
|-----------|-----|-----|-----------|
| 19:00 | ABCD1234abcd | h7IO_uGf | scan |
| 19:05 | none | r17L2icB | scan |
| 19:10 | none | W1BHWcHv | scan |
| 19:15 | EFGH5678efgh | h7IO_uGf | scan |

### Emails Table
| Timestamp | Email | CID | PID |
|-----------|-------|-----|-----|
| 19:01 | user1@email.com | ABCD1234abcd | h7IO_uGf |
| 19:06 | user2@email.com | none | r17L2icB |
| 19:11 | user3@email.com | none | W1BHWcHv |

### Insights
- Guest list: 2 scans, 1 email (50%)
- Promoter 1: 1 scan, 1 email (100%)
- Instagram: 1 scan, 1 email (100%)
- Total: 4 scans, 3 emails (75% overall conversion)
