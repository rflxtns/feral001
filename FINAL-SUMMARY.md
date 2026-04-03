# Taking Mime Guest List Pass - Final Setup

**MS Paint 90s aesthetic with 24-hour redemption window**

---

## What You Have

### 1. Guest List Pass Design (Prompt 10)
**Location:** `/313/PROMPTS.md` - Prompt 10

**Aesthetic:** Windows 95 MS Paint - looks like a 12 year old made it in 1998
- Bright clashing colors (cyan, magenta, lime, yellow)
- Comic Sans and Arial Black fonts
- Terrible gradients and spray paint effects
- Crude clipart-style elements
- Wonky hand-drawn numbering (X/25)
- QR code awkwardly placed
- Nostalgic amateur DIY charm

**Generates:** 16 variations (10A-10P) of hilariously terrible-on-purpose passes

---

### 2. Redemption Website (MS Paint Style)
**Location:** `/redemption-system/redeem-mspaint.html`

**Features:**
- Windows 95 window chrome
- Obnoxious rainbow gradient title
- Blinking marquee announcements
- 24-hour countdown timer
- Email + optional guest list code form
- Windows 95 outset/inset borders
- Fake visitor counter
- "Best viewed in Netscape Navigator" footer
- Mobile-friendly despite the chaos

**URL will be:** `https://[username].github.io/taking-mime/`

---

### 3. Hosting Setup
**Location:** `/redemption-system/GITHUB-PAGES-SETUP.md`

**How it works:**
1. Create GitHub repo `taking-mime`
2. Upload `redeem-mspaint.html` as `index.html`
3. Enable GitHub Pages in Settings
4. Site goes live in ~2 minutes
5. **Free, stable, fast, worldwide CDN**

---

### 4. QR Code Generator
**Location:** `/redemption-system/generate-qr-codes.js`

**Usage:**
```bash
cd redemption-system
pnpm install
pnpm run generate
```

**Generates:**
- 25 unique QR codes (pass-1-of-25.png through pass-25-of-25.png)
- `passes.json` - Database of codes
- `passes.csv` - Import to Airtable

Each QR links to: `https://[username].github.io/taking-mime/?code=UNIQUE-CODE`

---

## Complete Workflow

### Before Event

**1. Set Up GitHub Pages (5 min)**
- Create repo
- Upload `redeem-mspaint.html` as `index.html`
- Enable Pages
- Get your URL

**2. Configure Event Time (1 min)**
Edit `index.html` line ~230:
```javascript
const EVENT_START_TIME = new Date('2026-03-14T22:00:00-05:00');
```

**3. Generate QR Codes (2 min)**
Update `generate-qr-codes.js` with your GitHub Pages URL:
```javascript
const BASE_URL = 'https://[username].github.io/taking-mime';
```

Run: `pnpm run generate`

**4. Create Pass Designs**
Use Prompt 10 to generate 16 variations
- Pick your favorite MS Paint-style design
- Add the QR codes from `./qr-codes/`
- Export 25 passes (1/25 through 25/25)

**5. Set Up Airtable (10 min)**
- Create base "Taking Mime Redemptions"
- Fields: Code, Email, Redeemed At
- Create form
- Import `passes.csv`

**6. Connect Airtable to Site (5 min)**
Add Airtable form URL or API to `index.html` (see code comments)

**7. Test Everything**
- Visit your GitHub Pages URL
- Scan one QR code with phone
- Submit test email
- Check Airtable received it

---

### Event Night

**What Happens:**
1. Redemption window opens automatically (no action needed)
2. Distribute 25 guest list passes to VIPs
3. They scan QR codes during or after event
4. They enter email on hilariously terrible 90s website
5. Submissions go to Airtable
6. Countdown timer shows time remaining (creates urgency)

**Your Job:**
- Just enjoy the event
- Optional: Monitor Airtable in real-time (on phone)

---

### After 24 Hours

**Automatic:**
- Redemption window closes
- Site shows "TOO LATE!!!" message
- No more submissions accepted

**Your Job (10 min):**
1. Open Airtable
2. Review all 25 (or however many) redemptions
3. Check for duplicates/suspicious ones (rare)
4. Send collectibles via email (batch or one-by-one)

**Email Template:**
```
Subject: Your Taking Mime Collectible (#X/25)

Hey!

Thanks for coming to Taking Mime!

Attached is your exclusive guest list collectible (#X/25).
Only 25 exist. Keep it safe.

Donations welcome: [link]

See you next time!
- RFLXTNS
```

---

## Anti-Scam Features

✅ **24-hour window** - Limited attack surface
✅ **One-time codes** - Each QR works once
✅ **Airtable rate limiting** - Prevents spam
✅ **Manual review** - You approve before sending
✅ **No upfront commitment** - Don't send if suspicious

**Realistically:** Very low risk with 25 passes total

---

## Cost Breakdown

- GitHub Pages: **FREE**
- Airtable: **FREE** (1,200 records)
- QR Generation: **FREE**
- Email: **FREE** (your existing email)
- Domain (optional): ~$12/year

**Total: $0/month**

---

## Future Blockchain Migration

All redemptions are tracked in Airtable:
- Email addresses
- Redemption timestamps
- Unique codes

**Later, you can:**
1. Email everyone who redeemed
2. Collect wallet addresses
3. Mint NFTs for each pass (#1/25, #2/25, etc.)
4. Airdrop to wallets
5. Build on-chain RFLXTNS community

Database you build now = source of truth for future NFTs

---

## Files Checklist

### In `/redemption-system/`:
- [x] `redeem-mspaint.html` - MS Paint 90s redemption site
- [x] `generate-qr-codes.js` - QR code generator
- [x] `package.json` - Dependencies
- [x] `GITHUB-PAGES-SETUP.md` - Hosting guide
- [x] `24H-QUICKSTART.md` - Quick reference
- [x] `FINAL-SUMMARY.md` - This file

### After Running Generate:
- [ ] `qr-codes/` - 25 QR code PNGs
- [ ] `passes.json` - Redemption database
- [ ] `passes.csv` - Airtable import

### In `/313/`:
- [x] `PROMPTS.md` - Prompt 10 for pass designs
- [x] `flyer-tracking.yaml` - Track all prompts

---

## Quick Reference

**GitHub Pages URL format:**
```
https://[username].github.io/taking-mime/
```

**QR Code URL format:**
```
https://[username].github.io/taking-mime/?code=V1StGXR8_Z5j
```

**Redemption Flow:**

**For Regular Flyer Recipients (most people):**
1. Scan QR on flyer → Opens terrible 90s website
2. Enter email (no code needed)
3. Click obnoxious green button
4. Submission goes to Airtable
5. You send them venue address via email

**For Guest List Pass Holders (25 VIPs):**
1. Scan QR on guest list pass → Opens website with code pre-filled
2. Email auto-filled with their code
3. Click button
4. Submission goes to Airtable (marked as guest list)
5. You send them venue address + exclusive collectible (#X/25)

---

## Support

**Issues?**
- Check `/redemption-system/GITHUB-PAGES-SETUP.md` for troubleshooting
- Test locally first: `python3 -m http.server 8000`
- Check browser console (F12) for errors
- Verify event time is set correctly

**Questions?**
All docs are in `/redemption-system/` folder

---

## The Aesthetic

**Why MS Paint 90s?**
- Nostalgic and fun
- Stands out from "professional" designs
- Ironic exclusivity (terrible looking = more exclusive somehow)
- Meme potential (people will share it)
- Matches underground DIY rave culture
- "So bad it's good" vibe

**It's perfect for:**
- Underground events
- Ironic luxury
- Gen Z/Millennial nostalgia
- Anti-corporate aesthetics
- Meme-able content

Plus it's hilarious to show a door person a guest list pass that looks like a 12 year old made it in MS Paint, but it actually works.

---

**You're all set! Generate those passes and let the chaos begin. 🎨**
