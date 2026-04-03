# 24-Hour Redemption - Quick Start

**Simple, stable system for 24-hour redemption window.**

---

## Why 24 Hours Is Perfect

✅ **Creates urgency** - "Redeem now or lose it"
✅ **Limits scam window** - Less time for bad actors
✅ **Batch processing** - Review all redemptions at once after window closes
✅ **Simpler workflow** - One batch email vs. ongoing sends
✅ **Exclusive feel** - Limited time = more valuable

---

## Timeline

**Event Night - 10:00 PM**
- Event starts
- Redemption window OPENS
- Guests scan QR codes anytime during event

**Next Day - 10:00 PM** (24h later)
- Redemption window CLOSES automatically
- Late scanners see "Expired" message

**Day After - Your Time**
- Review all redemptions in Airtable (5-10 min)
- Send collectibles in one batch email

---

## Setup (10 Minutes)

### 1. Create Airtable (5 min)

1. Go to airtable.com → Create base "Taking Mime Redemptions"
2. Add fields:
   - Code (text)
   - Pass Number (text)
   - Email (email)
   - Redeemed At (created time)
3. Create form view → Get form URL
4. Import `passes.csv`

### 2. Configure Redemption Page (3 min)

1. Open `redeem-24h.html`
2. Change this line:
   ```javascript
   const EVENT_START_TIME = new Date('2026-03-14T22:00:00-05:00'); // Your event time
   ```
3. Replace `YOUR_AIRTABLE_FORM_URL` with your form URL
4. Upload to your domain

### 3. Generate QR Codes (2 min)

```bash
cd redemption-system
pnpm install
pnpm run generate
```

**Done!** QR codes in `./qr-codes/` ready to add to pass designs.

---

## What Guests See

### During 24h Window

```
┌─────────────────────────┐
│   TAKING MIME           │
│   RFLXTNS               │
├─────────────────────────┤
│ REDEMPTION CLOSES IN    │
│     23:45:12            │ ← Live countdown
├─────────────────────────┤
│ Claim Your Collectible  │
│                         │
│ [Enter Email]           │
│ [Claim Collectible]     │
│                         │
│ Donations Welcome       │
└─────────────────────────┘
```

### After 24h Expires

```
┌─────────────────────────┐
│   TAKING MIME           │
│   RFLXTNS               │
├─────────────────────────┤
│ ⛔                      │
│ Redemption Window       │
│ Closed                  │
│                         │
│ 24-hour period ended    │
└─────────────────────────┘
```

---

## Your Post-Event Workflow

### Step 1: Review (5 min)

1. Open Airtable 24h after event
2. See all redemptions at once
3. Quick scan for duplicates/suspicious emails
4. All legit? Great, move to step 2

### Step 2: Send Collectibles (Batch)

**Option A: Manual (Personalized)**

Send one email to all redeemers (BCC):

```
Subject: Your Taking Mime Collectible

Hey!

Thanks for coming to Taking Mime!

Your exclusive collectible is attached. Each one is numbered
and limited to just 25 total.

Keep it safe - holders get priority for future RFLXTNS events.

Donations still welcome: [Link]

See you next time,
RFLXTNS
```

**Option B: Automated (Zapier)**

- Trigger: Airtable new record
- Wait: 24 hours
- Send personalized email with their specific #X/25

### Step 3: Close It Out

1. Mark all as "Sent" in Airtable
2. Archive redemption data
3. You're done!

---

## Anti-Scam (Simplified for 24h)

**Built-in Protection:**

1. **Time limit** - Only 24 hours to redeem
2. **One-time codes** - Each code works once
3. **Rate limiting** - Airtable limits spam
4. **Manual review** - You check before sending

**Red Flags to Watch:**

- ❌ Same email on multiple codes
- ❌ Obviously fake emails (test@test.com)
- ❌ 10+ redemptions from same person

**What to Do:**

Just don't send collectible to suspicious ones. Takes 5 seconds.

**Realistic Threat Level:** Very low
- Only 25 codes total
- Need physical pass to get code
- You review before sending
- 24h window limits exposure

---

## Cost

**$0/month**

- Airtable: Free tier (plenty for 25 codes)
- Hosting: Free (Vercel/Netlify)
- Email: Your existing email
- QR Generation: Free script

---

## Checklist

**Before Event:**
- [ ] Airtable base created
- [ ] Form URL added to `redeem-24h.html`
- [ ] Event start time set in HTML
- [ ] Page uploaded to your domain
- [ ] QR codes generated (`pnpm run generate`)
- [ ] QR codes added to pass designs
- [ ] Test redemption yourself (scan, submit, check Airtable)
- [ ] Collectible images/PDFs prepared

**Event Night:**
- [ ] Redemption page is live
- [ ] Test on phone (scan one QR code)
- [ ] Distribute passes to guests

**Next 24h:**
- [ ] Monitor Airtable (optional - can just check at end)

**After 24h Closes:**
- [ ] Review all redemptions in Airtable
- [ ] Flag/remove any suspicious ones
- [ ] Send collectibles (batch email)
- [ ] Mark all as "Sent"
- [ ] Archive data

**Future:**
- [ ] Use redemption data for blockchain migration (later)

---

## Files You Need

```
redemption-system/
├── generate-qr-codes.js    ✅ Generates 25 QR codes
├── redeem-24h.html         ✅ Redemption page with countdown
├── package.json            ✅ Dependencies
├── 24H-QUICKSTART.md       ✅ This guide
└── SETUP-GUIDE.md          📚 Detailed guide

After running generate:
├── qr-codes/               📁 25 QR code images
│   ├── pass-1-of-25.png
│   ├── pass-2-of-25.png
│   └── ...
├── passes.json             📊 Database
└── passes.csv              📊 Import to Airtable
```

---

## Quick Troubleshooting

**"QR code doesn't work"**
- Make sure redemption page is uploaded
- Check event start time is set correctly
- Test URL manually in browser

**"Countdown shows wrong time"**
- Update `EVENT_START_TIME` in `redeem-24h.html`
- Include timezone offset (e.g., `-05:00` for EST)

**"Someone redeemed after 24h"**
- Shouldn't be possible - page shows "Expired"
- If it happened, check your event start time setting
- Don't send them collectible (window closed)

**"Airtable form not showing"**
- Replace `YOUR_AIRTABLE_FORM_URL` with actual URL
- Check URL includes `https://`

**"Guest says they didn't get collectible"**
- Check spam folder (tell them to check)
- Verify their email in Airtable
- Resend if legit

---

## Next Steps

1. **Now:** Set up Airtable + upload redemption page
2. **Event week:** Generate QR codes, add to designs
3. **Event night:** Goes live automatically
4. **24h later:** Review and send collectibles
5. **Future:** Use data for blockchain migration

Simple, stable, $0, ready in 10 minutes. 🎭
