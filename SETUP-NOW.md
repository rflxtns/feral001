# Taking Mime - Complete Setup (Do This Now!)

**Time needed:** 15 minutes total

---

## Step 1: Set Up GitHub Pages (5 minutes)

### Create GitHub Repository

1. Go to https://github.com/new
2. **Repository name:** `taking-mime`
3. **Public** (required for free GitHub Pages)
4. Click **"Create repository"**

### Upload Files

1. In your new repo, click **"uploading an existing file"**
2. Drag and drop these files:
   - `redeem-instant.html` → **rename to** `index.html`
   - `map.jpg` (your venue map image - create this first!)
   - `welcome.wav` or `welcome.mp3` (optional 90s sound effect)
3. Click **"Commit changes"**

### Enable GitHub Pages

1. Go to repo **Settings** (top right)
2. Click **"Pages"** in left sidebar
3. Under "Source": Select **main branch**
4. Click **Save**
5. Wait ~2 minutes

### Get Your URL

Your site is now live at:
```
https://[YOUR-GITHUB-USERNAME].github.io/taking-mime/
```

Example: `https://rflxtns.github.io/taking-mime/`

**Test it:** Visit the URL in your browser. Should see the MS Paint 90s site!

---

## Step 2: Update Redemption Site Info (2 minutes)

Before generating QR codes, edit `index.html` on GitHub to add your real party info:

1. In GitHub repo, click `index.html`
2. Click pencil icon (Edit)
3. Find and update these sections:

**Party Address (around line 300):**
```html
<div class="address-box">
  YOUR ACTUAL ADDRESS HERE<br>
  CITY, STATE ZIP
</div>
```

**Party Details (around line 310):**
```html
<strong>DOORS:</strong> 10PM<br>
<strong>AGE:</strong> 21+<br>
<strong>COVER:</strong> $10<br>
```

**Instructions (around line 330):**
```html
<li><strong>PARKING:</strong> Your actual parking info</li>
<li><strong>ENTRY:</strong> Your actual entry instructions</li>
```

**VIP Section (around line 380):**
Update VIP perks, early entry time, free drink details, etc.

4. Click **"Commit changes"** at bottom

---

## Step 3: Create Map Image (5 minutes)

### Option A: Screenshot from Google Maps
1. Go to Google Maps
2. Search your venue address
3. Take screenshot
4. Crop to just the map
5. Save as `map.jpg`

### Option B: Use MS Paint (on brand!)
1. Screenshot Google Maps
2. Open in MS Paint
3. Add terrible annotations (arrows, text boxes)
4. Draw crude directions
5. Save as `map.jpg`

### Upload Map
1. Go to GitHub repo
2. Click "Add file" → "Upload files"
3. Upload `map.jpg`
4. Commit

---

## Step 4: Generate QR Codes (3 minutes)

**IMPORTANT:** Use YOUR actual GitHub Pages URL!

### Update Generator Script

1. Open `generate-qr-codes.js`
2. Change line 9 to YOUR username:

```javascript
const BASE_URL = 'https://YOUR-GITHUB-USERNAME.github.io/taking-mime';
```

Example:
```javascript
const BASE_URL = 'https://rflxtns.github.io/taking-mime';
```

### Generate 25 QR Codes + 1 Regular Flyer QR

Run:
```bash
cd /Users/mike/Documents/Personal/Programming/01-ACTIVE/313/redemption-system
pnpm install
pnpm run generate
```

**This creates:**
- `qr-codes/pass-1-of-25.png` through `pass-25-of-25.png` (Guest list QRs with codes)
- `qr-codes/regular-flyer.png` (Regular flyer QR - no code)
- `passes.json` - Database file
- `passes.csv` - Import to Airtable

### What The QR Codes Link To

**Guest List Pass QRs (25 codes):**
```
https://[username].github.io/taking-mime/?code=V1StGXR8_Z5j
https://[username].github.io/taking-mime/?code=aBc123XyZ456
... (25 unique codes)
```
→ Auto-fills "SECRET CODE" field → Shows VIP page

**Regular Flyer QR (1 code for mass distribution):**
```
https://[username].github.io/taking-mime/
```
→ No code → Shows regular party info page

---

## Step 5: Test Everything (2 minutes)

### Test Regular Flyer QR
1. Open `qr-codes/regular-flyer.png`
2. Scan with phone
3. Should open your GitHub Pages site
4. Enter email (any email for testing)
5. Click "REVEAL THE LOCATION"
6. Should show regular party info (with cover charge)

### Test Guest List QR
1. Open `qr-codes/pass-1-of-25.png`
2. Scan with phone
3. Should open site with "SECRET CODE" pre-filled
4. Enter email
5. Click "REVEAL THE LOCATION"
6. Should show VIP page (no cover, early entry, collectible mention)

**Both working?** You're done! ✅

---

## Step 6: Track Signups (Optional - 5 minutes)

If you want to collect emails in Airtable:

### Create Airtable
1. Go to airtable.com
2. Create base "Taking Mime Signups"
3. Fields:
   - Email (email)
   - Code (text)
   - Timestamp (created time)

### Add to Website
Edit `index.html` around line 480 (in the form submit section):

```javascript
// Send to Airtable
await fetch('YOUR_AIRTABLE_WEB_API_URL', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    fields: {
      Email: email,
      Code: code || 'No code (regular)',
      Timestamp: new Date().toISOString()
    }
  })
});
```

Or use Airtable form and redirect to it.

**OR** skip this entirely - the site still works, you just won't collect emails.

---

## File Checklist

### In GitHub Repo (`taking-mime`):
- [ ] `index.html` (your redeem-instant.html renamed)
- [ ] `map.jpg` (venue map image)
- [ ] `welcome.wav` or `welcome.mp3` (optional audio)

### Generated Locally:
- [ ] `qr-codes/pass-1-of-25.png` through `pass-25-of-25.png`
- [ ] `qr-codes/regular-flyer.png`
- [ ] `passes.json`
- [ ] `passes.csv`

---

## What To Print

### For Guest List (25 VIP passes):
Design passes in Figma/Photoshop with MS Paint aesthetic (use Prompt 10):
- **Pass #1/25** with QR code from `pass-1-of-25.png`
- **Pass #2/25** with QR code from `pass-2-of-25.png`
- ... etc through 25/25

Each pass links to `?code=UNIQUE-CODE` and shows VIP page.

### For Regular Flyers (mass distribution):
Design flyer with MS Paint aesthetic:
- Event name, date, vibes
- **One QR code** from `regular-flyer.png` (no code)
- "Scan for location!"

Everyone scans same QR, gets regular party info page.

---

## URLs Reference

**Your GitHub Pages site:**
```
https://[username].github.io/taking-mime/
```

**Regular flyer QR points to:**
```
https://[username].github.io/taking-mime/
```

**Guest list QR #1 points to:**
```
https://[username].github.io/taking-mime/?code=[UNIQUE-CODE-1]
```

**Guest list QR #25 points to:**
```
https://[username].github.io/taking-mime/?code=[UNIQUE-CODE-25]
```

---

## Troubleshooting

**"Site not loading"**
- Wait 2-3 minutes after enabling Pages
- Check Settings → Pages shows green checkmark
- Try incognito mode

**"QR code goes to 404"**
- Make sure file is named `index.html` not `redeem-instant.html`
- Check GitHub Pages is enabled
- Verify URL matches your username

**"Map not showing"**
- Make sure file is named exactly `map.jpg`
- Check it's uploaded to repo root (not in a folder)
- Try opening `https://[username].github.io/taking-mime/map.jpg` directly

**"Countdown showing wrong time"**
- Already set to 3AM on 3/14/2026 Eastern Time
- If you need to change: Edit `index.html` line ~240

**"Audio not playing"**
- Totally optional, works fine without it
- Modern browsers require user click before playing audio
- If you want it: Upload `welcome.wav` or `welcome.mp3` to repo

---

## Optional: Add .wav Sound

Find a terrible 90s sound effect:
1. Download from freesound.org or similar
2. Name it `welcome.wav` or `welcome.mp3`
3. Upload to GitHub repo
4. Should auto-play on click (already coded in)

**Suggested sounds:**
- AOL "You've got mail"
- Windows 95 startup
- Dial-up modem sound
- Generic MIDI music

---

## You're Done!

**What you have:**
✅ Live website at `[username].github.io/taking-mime`
✅ 25 unique guest list QR codes
✅ 1 regular flyer QR code
✅ Instant info reveal (no email delays)
✅ Different pages for VIP vs. regular
✅ MS Paint 90s aesthetic
✅ Countdown timer (expires 3AM 3/14)
✅ Free hosting forever

**Next:**
- Design your guest list passes with the QR codes
- Design your regular flyers with the regular QR
- Print and distribute
- Watch people scan and get hyped!

**Cost:** $0
