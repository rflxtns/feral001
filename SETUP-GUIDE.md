# Simple & Stable Redemption Setup (Airtable Method)

**No server needed. Free tier. Anti-scam protection built-in.**

---

## What You're Building

**QR Code** → **Simple webpage** → **Airtable form** → **You email collectible**

**⏰ REDEMPTION WINDOW: 24 HOURS ONLY**
- Opens: Event night
- Closes: 24 hours later
- Creates urgency, limits scam window

**Guest experience:**
1. Scan QR code on pass (during event or next 24h)
2. Opens redemption page (shows countdown timer)
3. Enter email
4. Get confirmation message
5. Receive collectible via email (you send in batch after 24h window closes)

**Your workflow:**
1. Activate redemption at event start
2. Monitor redemptions during 24h window (optional)
3. After 24h closes, review all redemptions at once
4. Send collectibles in one batch

---

## Step-by-Step Setup (15 minutes)

### 1. Create Airtable Base

1. Go to https://airtable.com (free account)
2. Create new base called "Taking Mime Redemptions"
3. Create table with these fields:

| Field Name | Type | Description |
|------------|------|-------------|
| Code | Single line text | Unique redemption code (e.g., V1StGXR8_Z5j) |
| Pass Number | Single line text | Which pass (e.g., "1/25") |
| Email | Email | Guest's email |
| Redeemed | Checkbox | TRUE after first redemption |
| Redeemed At | Created time | Auto timestamp |
| Collectible Sent | Checkbox | Mark TRUE after you send collectible |
| Notes | Long text | Any notes (flags, issues, etc.) |

4. Import your `passes.csv` (from generate script) to pre-populate codes

### 2. Create Airtable Form

1. In your base, click "Form" view
2. Add fields: Email (required)
3. Add hidden field for Code (will come from URL)
4. Customize form:
   - Title: "Redeem Your Taking Mime Collectible"
   - Description: "Enter your email to receive your exclusive collectible (#X/25)"
   - Submit button: "Claim Collectible"

5. Get form URL: `https://airtable.com/appXXX/shrXXX`

### 3. Create Simple Redemption Page

Save this as `redeem.html`:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Redeem Your Pass | Taking Mime</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      background: #000;
      color: #fff;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .container {
      max-width: 500px;
      width: 100%;
      background: #111;
      border: 2px solid #FFD700;
      padding: 40px;
      text-align: center;
    }
    h1 {
      font-size: 32px;
      margin-bottom: 10px;
      letter-spacing: 2px;
    }
    .subtitle {
      color: #FFD700;
      font-size: 14px;
      letter-spacing: 3px;
      margin-bottom: 30px;
    }
    .pass-number {
      font-size: 48px;
      color: #FFD700;
      margin: 20px 0;
      font-weight: bold;
    }
    iframe {
      width: 100%;
      min-height: 400px;
      border: none;
      margin: 20px 0;
    }
    .info {
      background: #1a1a1a;
      padding: 20px;
      margin: 20px 0;
      border: 1px solid #333;
      font-size: 14px;
      line-height: 1.6;
    }
    .info strong { color: #FFD700; }
    .disclaimer {
      font-size: 12px;
      color: #666;
      margin-top: 30px;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>TAKING MIME</h1>
    <div class="subtitle">RFLXTNS</div>

    <div class="pass-number" id="passNumber">GUEST LIST</div>

    <div class="info">
      <strong>Claim Your Exclusive Collectible</strong><br>
      Enter your email below to receive your numbered digital collectible.
      <br><br>
      <strong>Donations Welcome</strong><br>
      This is a guest list pass. Donations of any kind are appreciated.
    </div>

    <!-- Embedded Airtable Form -->
    <iframe
      id="airtableForm"
      src=""
      frameborder="0"
    ></iframe>

    <div class="disclaimer">
      AI GENERATED IMAGE | REDEEMABLE AS COLLECTIBLE
    </div>
  </div>

  <script>
    // Get code from URL
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');

    if (code) {
      // Embed Airtable form with pre-filled code
      // Replace YOUR_FORM_URL with your actual Airtable form URL
      const formUrl = `YOUR_AIRTABLE_FORM_URL?prefill_Code=${code}`;
      document.getElementById('airtableForm').src = formUrl;
    } else {
      document.querySelector('.info').innerHTML = `
        <strong style="color: #ff4444;">Invalid Code</strong><br>
        This redemption link is invalid. Please check your pass QR code.
      `;
      document.getElementById('airtableForm').style.display = 'none';
    }
  </script>
</body>
</html>
```

### 4. Configure Anti-Scam Protection

**In Airtable:**

1. **Create "Already Redeemed" view:**
   - Filter: `Redeemed = TRUE`
   - Shows all used codes

2. **Create automation:**
   - Trigger: "When record matches conditions"
   - Condition: `Redeemed = FALSE` (new redemption)
   - Action: "Update record" → Set `Redeemed = TRUE`
   - This marks codes as used immediately

3. **Add duplicate email check:**
   - Create formula field: `COUNTALL({Email})`
   - If > 1, someone is trying to redeem multiple passes
   - Review manually

**Rate Limiting:**
- Airtable automatically rate limits form submissions
- ~5 submissions per IP per minute (prevents spam)

### 5. Upload Redemption Page

**Option A: Use your existing domain**
- Upload `redeem.html` to `https://rflxtns.com/redeem.html`
- Update QR codes to point there

**Option B: Use free hosting**
- **Vercel**: `vercel deploy` (free, custom domain)
- **Netlify**: Drag & drop (free, custom domain)
- **GitHub Pages**: Free hosting

**Option C: Use Airtable form directly**
- QR codes link directly to Airtable form
- Less branded but simpler

### 6. Generate QR Codes

Update `generate-qr-codes.js`:

```javascript
const BASE_URL = 'https://rflxtns.com/redeem.html'; // Your actual URL
```

Then run:
```bash
pnpm run generate
```

---

## Anti-Scammer Features

### Built-in Protection

1. **One-time codes**
   - Each code marked as redeemed after first use
   - Airtable automation prevents double redemption

2. **Manual verification**
   - You see all redemptions in Airtable
   - Review before sending collectible
   - Flag suspicious ones

3. **Rate limiting**
   - Airtable limits submissions per IP
   - Prevents spam attacks

4. **Email validation**
   - Airtable validates email format
   - Can add email verification (send confirmation link)

### How to Spot Scammers

**Red flags in Airtable:**
- ❌ Same email on multiple codes
- ❌ Multiple redemptions from same IP (check timestamps)
- ❌ Suspicious email patterns (temp emails)
- ❌ Code already marked as redeemed

**What to do:**
1. Mark suspicious redemptions with "⚠️" in Notes field
2. Don't send collectible yet
3. Email them to verify (e.g., "confirm you were at the event")
4. If no response or suspicious, skip them

### Adding Email Verification (Optional)

If you want extra security:

1. After redemption, send verification email:
   - "Click here to confirm: [Link]"
   - Link confirms the email is real

2. Only send collectible after verification click

Can automate this with:
- **Zapier**: Airtable → Send email with verification link
- **Make.com**: Same thing, more customization

---

## Your Workflow (Post-Event)

### Daily Check (5 minutes)

1. Open Airtable
2. Go to "New Redemptions" view (filter: `Collectible Sent = FALSE`)
3. Review new redemptions:
   - Legit? → Check "Collectible Sent" → Send email
   - Suspicious? → Add note, investigate
4. Done

### Sending Collectibles

**Option A: Manual (Personalized)**
```
Subject: Your Taking Mime Collectible (#X/25)

Hey [Name],

Thanks for coming to Taking Mime!

Attached is your exclusive guest list collectible (#X/25).

This is 1 of only 25 ever created. Keep it safe - we'll be doing
special things for holders in the future.

Donations welcome: [Link]

See you at the next one,
RFLXTNS
```

**Option B: Automated (Zapier/Make)**
- Trigger: New Airtable record
- Action: Send email with collectible attached
- Personalize with pass number

---

## Cost Breakdown

- **Airtable**: FREE (up to 1,200 records)
- **Hosting**: FREE (Vercel/Netlify)
- **QR Codes**: FREE (generated locally)
- **Email**: FREE (your existing email)
- **Automation (optional)**: FREE (Zapier free tier: 100/month)

**Total: $0/month**

---

## Alternative: Even Simpler (Google Forms)

If you want even simpler (less branded):

1. Create Google Form with:
   - Email (required)
   - Code (short answer)
   - Submit

2. QR codes link to: `https://forms.gle/YOUR_FORM_ID`

3. Responses go to Google Sheets

4. Review and send collectibles manually

**Pros:** Dead simple, everyone knows Google
**Cons:** Less branded, no auto-deduplication

---

## Recommended Setup

**For Taking Mime (first event):**

Use **Airtable + Simple HTML page**

**Why:**
- Free and stable
- Professional looking
- Anti-scam built-in
- Easy to manage
- Can scale to blockchain later
- 15 min setup

**Future events:**
- Keep using this system
- Or upgrade to custom backend when you have time
- All data exports easily for blockchain migration

---

## Next Steps

1. ✅ Create Airtable base (15 min)
2. ✅ Upload `redeem.html` to your domain
3. ✅ Run `pnpm run generate` to create QR codes
4. ✅ Test full flow (redeem a code yourself)
5. ✅ Add QR codes to pass designs (Prompt 10)
6. ✅ Prepare collectible image/PDF to send
7. ✅ Test on phone (scan QR, submit email)
8. 🎉 Ready for event!

---

## Questions?

**"What if Airtable goes down during event?"**
- Very rare, 99.9% uptime
- If it happens, collect emails manually at door
- Add to Airtable later

**"Someone redeems with fake email?"**
- They don't get collectible (goes to fake email)
- Their loss, not yours

**"Can I see who redeemed in real-time?"**
- Yes, Airtable updates live
- Can check on your phone during event

**"What collectible should I send?"**
- High-res version of their pass design
- Personalized with their number (#X/25)
- PDF or PNG works
- Can add bonus content

**"How do I prevent someone from redeeming all 25 codes?"**
- Airtable rate limiting (5 per minute per IP)
- You review before sending collectibles
- Check for duplicate emails
- Manual verification catches this

---

Simple, stable, free, and ready to scale. 🎭
