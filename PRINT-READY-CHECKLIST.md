# Print-Ready Checklist ✓

## ✅ System Status: READY TO PRINT

Everything is generated and ready. Follow this checklist before printing.

---

## 1. Files Generated ✓

### Guest List Passes (99)
- [x] QR codes: `qr-codes/pass-1-of-99.png` through `pass-99-of-99.png`
- [x] Pass cards: `pass-cards-final-svg/pass-1-of-99.svg` through `pass-99-of-99.svg`
- [x] Database: `passes.json` (has all 99 unique codes)
- [x] Features: Unique 4-letter codes, trippy gradients, correct numbering (1/99 - 99/99)

### Promoter Flyers (20)
- [x] QR codes: `qr-codes/promoter-*.png` (20 files)
- [x] Flyers: `promoter-flyers-svg/promoter-flyer-*.svg` (20 files)
- [x] Database: `promoter-codes.json` (has all 20 PIDs)

### Social Media Links (12)
- [x] Database: `social-links.json` (12 trackable URLs)
- [x] Copy guide: `SOCIAL-MEDIA-LINKS.md`

---

## 2. Before Printing - Verify These

### Check Pass Card SVGs Look Good
```bash
# Open a few pass cards in browser/Affinity to verify:
open pass-cards-final-svg/pass-1-of-99.svg
open pass-cards-final-svg/pass-50-of-99.svg
open pass-cards-final-svg/pass-99-of-99.svg
```

**Verify:**
- [ ] QR code visible and correct size
- [ ] 4-letter code visible (e.g., "MZYJ")
- [ ] Pass number visible (e.g., "1/99")
- [ ] Trippy gradient background visible
- [ ] All design elements intact

### Check Promoter Flyers Look Good
```bash
# Open a few flyers to verify:
open promoter-flyers-svg/promoter-flyer-1A.svg
open promoter-flyers-svg/promoter-flyer-10A.svg
```

**Verify:**
- [ ] QR code visible and correct size
- [ ] Promoter ID visible (if you added {{PROMOTER_ID}} placeholder)
- [ ] All design elements intact

### Test QR Codes Scan
```bash
# Use your phone to scan:
qr-codes/pass-1-of-99.png
qr-codes/promoter-*.png
```

**Current URL format (before GitHub Pages setup):**
```
https://YOUR-GITHUB-USERNAME.github.io/taking-mime?cid=...&pid=...
```

**These WON'T WORK yet** until you:
1. Update `BASE_URL` in `generate-qr-codes.js`
2. Setup GitHub Pages
3. Regenerate QR codes

---

## 3. GitHub Pages Setup (REQUIRED Before Printing)

### Critical: Update BASE_URL First
```bash
# Edit generate-qr-codes.js and change:
const BASE_URL = 'https://YOUR-GITHUB-USERNAME.github.io/taking-mime';

# To your actual GitHub username:
const BASE_URL = 'https://rflxtns.github.io/taking-mime';
# (replace 'rflxtns' with your username)
```

### Regenerate Everything with Correct URL
```bash
bun run generate                    # Regenerate QR codes
bun run generate-from-svg          # Regenerate pass cards
bun run generate-promoter-flyers   # Regenerate promoter flyers
bun run generate-social-links      # Regenerate social links
```

### Setup GitHub Pages
```bash
# Create repo and upload
mkdir taking-mime
cd taking-mime
cp /path/to/redeem-instant.html index.html

# Edit index.html - Update webhook URL (line ~677):
const AIRTABLE_WEBHOOK = 'https://hooks.airtable.com/workflows/v1/...';

git init
git add index.html
git commit -m "Add redemption page"
git remote add origin https://github.com/YOUR-USERNAME/taking-mime.git
git push -u origin main
```

### Enable Pages
1. GitHub repo → Settings → Pages
2. Source: main branch
3. Save
4. Wait 1-2 minutes
5. Visit: `https://YOUR-USERNAME.github.io/taking-mime`

### Test Live Site
- [ ] Page loads correctly
- [ ] Form works
- [ ] Countdown shows
- [ ] Test URL with parameters: `?cid=TEST1234&pid=TEST`
- [ ] Check console for tracking logs

---

## 4. Airtable Setup (Optional but Recommended)

### Create Airtable Base
**Table: Events**
| Field | Type |
|-------|------|
| eventType | Single select: "scan" or "email_submission" |
| email | Email |
| cid | Single line text |
| pid | Single line text |
| timestamp | Date & time |

### Create Automation Webhook
1. Automations → New
2. Trigger: "When webhook received"
3. Action: "Create record" in Events table
4. Map fields: `{eventType}`, `{email}`, `{cid}`, `{pid}`, `{timestamp}`
5. Copy webhook URL
6. Update in `index.html`

### Test Tracking
1. Visit your page with test parameters
2. Check Airtable - should see scan event
3. Submit email
4. Check Airtable - should see email event

---

## 5. Final Print Preparation

### Convert to PNG (if needed)
```bash
# Guest list passes
bun run convert-svg-to-png

# Promoter flyers
bun run convert-promoter-flyers
```

### Print Specifications

**Guest List Passes (1080x1080):**
- Format: PNG or PDF
- Size: 1080x1080 pixels (square)
- Resolution: 300 DPI for print
- Color: RGB for digital, CMYK for professional print
- Recommended: Print as 4"x4" cards

**Promoter Flyers (6x4 ratio):**
- Format: PNG or PDF  
- Size: 1800x1200 pixels
- Resolution: 300 DPI
- Recommended: Print as 6"x4" postcards

### Print Order
```
Guest List: 99 cards (1 of each design)
Promoter Flyers: 20 unique designs × 25-100 copies each = 500-2000 total
```

---

## 6. Pre-Print Test Checklist

Before sending to printer:

### Guest List Passes
- [ ] Scan QR code #1 with phone - opens correct URL
- [ ] Scan QR code #50 with phone - opens correct URL
- [ ] Scan QR code #99 with phone - opens correct URL
- [ ] All 99 codes are unique (check passes.json)
- [ ] Display codes are 4 letters only (no numbers/dashes)
- [ ] Pass numbers show /99 not /25

### Promoter Flyers
- [ ] Scan promoter QR #1 - opens correct URL (no cid parameter)
- [ ] Scan promoter QR #10 - opens correct URL
- [ ] All 20 PIDs are unique (check promoter-codes.json)
- [ ] Each flyer has different QR code

### Website
- [ ] Live at your GitHub Pages URL
- [ ] Scans log to Airtable (or works without if no Airtable)
- [ ] Email submissions log to Airtable
- [ ] Countdown shows correct end time (3AM March 14, 2026)
- [ ] Party info hidden until email submitted
- [ ] Guest list holders see VIP page
- [ ] Regular attendees see regular page

---

## 7. Distribution Reference

### Guest List (99 passes)
- Give to VIPs, crew, special guests
- 1 pass per person
- They scan to redeem

### Promoters (20 flyers)
- Give each promoter their unique flyer
- They print 25-100 copies
- Distribute at different locations
- Track which promoter brings most people

### Social Media (12 links)
- Open `SOCIAL-MEDIA-LINKS.md`
- Copy URL for Instagram Story → Post with link sticker
- Copy URL for Twitter → Tweet it
- Copy URL for TikTok → Add to bio
- etc.

---

## 8. Day-of Event Checklist

### Before Event (March 13, 2026)
- [ ] Website is live
- [ ] Airtable tracking working
- [ ] All passes/flyers distributed
- [ ] Social media links posted

### During Event
- [ ] Monitor Airtable for scans in real-time
- [ ] Watch conversion rates
- [ ] See which sources perform best

### After Event
- [ ] Export Airtable data
- [ ] Analyze results
- [ ] See which promoter/channel drove most traffic

---

## ✅ YOU'RE READY WHEN:

1. ✅ GitHub Pages is live with correct URL
2. ✅ QR codes regenerated with live URL
3. ✅ Test scans work on your phone
4. ✅ Airtable tracking works (or you're OK without it)
5. ✅ Pass cards look good in preview
6. ✅ Promoter flyers look good in preview

**Then:** Send to printer with confidence! 🎉

---

## Quick Reference

```bash
# Regenerate everything after updating BASE_URL:
bun run generate && bun run generate-from-svg && bun run generate-promoter-flyers && bun run generate-social-links

# Convert to PNG:
bun run convert-svg-to-png && bun run convert-promoter-flyers

# Test a QR code:
open qr-codes/pass-1-of-99.png

# Check databases:
cat passes.json | jq '.[0]'
cat promoter-codes.json | jq '.[0]'
cat social-links.json | jq '.[0]'
```

---

**Need help?** All docs are in the `redemption-system/` folder.
