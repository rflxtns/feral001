# Promoter Tracking System

Track which promoters are bringing people to your event using unique QR codes.

---

## How It Works

Each promoter gets a **unique QR code** that links to:
```
https://username.github.io/taking-mime/?promoter=PROMOTER-A
```

When someone scans that QR, fills out the form, and submits their email:
- Their submission is tracked with the promoter ID
- You can see which promoters are bringing the most people
- All data goes to Airtable with: `Email`, `Code`, `Promoter`, `Timestamp`

---

## Three Types of QR Codes

### 1. Guest List Passes (25 unique codes)
**Example:**
```
https://username.github.io/taking-mime/?code=V1StGXR8_Z5j
```

**What happens:**
- Email collected
- Code = `V1StGXR8_Z5j`
- Promoter = `direct` (no promoter)
- Shows VIP page (no cover, early entry, collectible)

**Files created:**
- `qr-codes/pass-1-of-25.png` through `pass-25-of-25.png`
- `passes.json` (database of all codes)
- `passes.csv` (spreadsheet export)

---

### 2. Promoter Flyers (6 unique tracking IDs)
**Example:**
```
https://username.github.io/taking-mime/?promoter=PROMOTER-B
```

**What happens:**
- Email collected
- Code = `No code`
- Promoter = `PROMOTER-B`
- Shows regular page (with cover charge, regular entry)

**Files created:**
- `qr-codes/promoter-PROMOTER-A.png`
- `qr-codes/promoter-PROMOTER-B.png`
- `qr-codes/promoter-PROMOTER-C.png`
- `qr-codes/promoter-PROMOTER-D.png`
- `qr-codes/promoter-PROMOTER-E.png`
- `qr-codes/promoter-PROMOTER-F.png`
- `promoter-codes.json` (database of promoter QRs)

---

### 3. Direct Traffic (no QR code)
**Example:**
```
https://username.github.io/taking-mime/
```

**What happens:**
- Email collected
- Code = `No code`
- Promoter = `direct`
- Shows regular page

**Use for:**
- Sharing URL on social media
- DMs, group chats, etc.

---

## Customizing Promoter Names

Edit `generate-qr-codes.js` around **line 55** to change promoter IDs:

```javascript
const promoters = [
  { id: 'DJ-MIKE', name: 'DJ Mike' },
  { id: 'SARAH-CREW', name: 'Sarah Crew' },
  { id: 'TECHNO-COLLECTIVE', name: 'Techno Collective' },
  { id: 'WAREHOUSE-SQUAD', name: 'Warehouse Squad' },
  { id: 'BASS-HEADS', name: 'Bass Heads' },
  { id: 'RFLXTNS-CORE', name: 'RFLXTNS Core' },
];
```

**Rules:**
- `id` = Used in URL (keep it short, no spaces, uppercase)
- `name` = Human-readable name for your reference

Then regenerate:
```bash
pnpm run generate
```

---

## Distribution Strategy

### Print 6 Batches of 25 Flyers
1. **Batch A**: 25 flyers with `promoter-PROMOTER-A.png` QR
2. **Batch B**: 25 flyers with `promoter-PROMOTER-B.png` QR
3. **Batch C**: 25 flyers with `promoter-PROMOTER-C.png` QR
4. **Batch D**: 25 flyers with `promoter-PROMOTER-D.png` QR
5. **Batch E**: 25 flyers with `promoter-PROMOTER-E.png` QR
6. **Batch F**: 25 flyers with `promoter-PROMOTER-F.png` QR

Give each promoter their batch of 25.

### Guest List Passes
Give out the 25 individual guest list passes (`pass-1-of-25.png` through `pass-25-of-25.png`) to VIPs.

---

## Tracking Results in Airtable

### Airtable Setup

**Base name:** Taking Mime Event Tracker

**Table:** Submissions

**Columns:**
| Column | Type | Purpose |
|--------|------|---------|
| Email | Single line text | Attendee email |
| Code | Single line text | Guest list code (or "No code") |
| Promoter | Single line text | Promoter ID or "direct" |
| Timestamp | Date | When they signed up |

### Example Data

| Email | Code | Promoter | Timestamp |
|-------|------|----------|-----------|
| vip@example.com | V1StGXR8_Z5j | direct | 2026-03-12 10:30 |
| person@example.com | No code | PROMOTER-A | 2026-03-12 11:15 |
| friend@example.com | No code | PROMOTER-B | 2026-03-12 12:00 |
| cool@example.com | ABC123DEF456 | direct | 2026-03-12 14:30 |

### Analysis Queries

**Which promoter brought the most people?**
- Group by `Promoter` field
- Count records
- Sort descending

**How many VIPs signed up?**
- Filter: `Code` is not "No code"
- Count records

**When did most signups happen?**
- Group by `Timestamp` (by hour)
- Count records

---

## Airtable Webhook Integration

### Step 1: Create Airtable Automation

1. Go to your Airtable base
2. Click **Automations** → **Create automation**
3. Trigger: **When a webhook is received**
4. Copy the webhook URL

### Step 2: Add to HTML

Edit `redeem-instant.html` around **line 750**:

```javascript
await fetch('YOUR_AIRTABLE_WEBHOOK_URL_HERE', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    fields: {
      Email: email,
      Code: code || 'No code',
      Promoter: promoterId,
      Timestamp: new Date().toISOString()
    }
  })
});
```

Replace `YOUR_AIRTABLE_WEBHOOK_URL_HERE` with your actual webhook URL.

### Step 3: Configure Automation Action

1. Action: **Create record**
2. Table: **Submissions**
3. Map fields:
   - Email → `{{ webhook.body.fields.Email }}`
   - Code → `{{ webhook.body.fields.Code }}`
   - Promoter → `{{ webhook.body.fields.Promoter }}`
   - Timestamp → `{{ webhook.body.fields.Timestamp }}`

### Step 4: Test

1. Save automation
2. Go to your site
3. Submit the form
4. Check Airtable for new record

---

## Security & Rate Limiting

**Airtable automatically limits:**
- 5 requests per second per base
- 50,000 records per base (free tier)

**For additional protection:**
1. Use Cloudflare in front of GitHub Pages
2. Add CAPTCHA if you get spam
3. Monitor Airtable for duplicate emails
4. Manually review submissions before the event

**The 24-hour window helps prevent abuse:**
- Window closes at 3AM on 3/14/2026
- After that, form becomes inaccessible

---

## Files Generated

After running `pnpm run generate`, you'll have:

```
redemption-system/
├── qr-codes/
│   ├── pass-1-of-25.png         ← Guest list QR #1
│   ├── pass-2-of-25.png         ← Guest list QR #2
│   ├── ...                      ← (25 total)
│   ├── pass-25-of-25.png        ← Guest list QR #25
│   ├── promoter-PROMOTER-A.png  ← Promoter A's QR
│   ├── promoter-PROMOTER-B.png  ← Promoter B's QR
│   ├── promoter-PROMOTER-C.png  ← Promoter C's QR
│   ├── promoter-PROMOTER-D.png  ← Promoter D's QR
│   ├── promoter-PROMOTER-E.png  ← Promoter E's QR
│   └── promoter-PROMOTER-F.png  ← Promoter F's QR
├── passes.json                  ← Guest list database
├── passes.csv                   ← Guest list spreadsheet
└── promoter-codes.json          ← Promoter tracking database
```

---

## Example Workflow

### Before the Event

1. **Generate all QR codes:**
   ```bash
   pnpm run generate
   ```

2. **Generate guest list pass cards (optional):**
   ```bash
   pnpm run generate-passes
   ```

3. **Print flyers:**
   - 6 batches of 25 with different promoter QRs
   - Print guest list passes separately

4. **Distribute:**
   - Give each promoter their batch of 25 flyers
   - Give VIPs their individual numbered passes

5. **Set up Airtable webhook** in `redeem-instant.html`

6. **Deploy to GitHub Pages**

### During Signup Window

- People scan QR codes
- They enter email (and code if they have one)
- Data flows to Airtable automatically
- You can watch signups in real-time

### After 3AM on 3/14/2026

- Window automatically closes
- Form shows "TOO LATE!!!" message
- You can analyze Airtable data:
  - Total signups
  - Guest list vs regular
  - Which promoters brought people
  - Signup timeline

---

## Testing

### Test Guest List Flow
1. Scan `pass-1-of-25.png` QR code
2. Enter test email
3. Code should auto-fill
4. Submit form
5. Should see VIP page (no cover, early entry)

### Test Promoter Tracking Flow
1. Scan `promoter-PROMOTER-A.png` QR code
2. Enter test email
3. Submit form (no code)
4. Should see regular page (with cover charge)
5. Check Airtable: Promoter should be `PROMOTER-A`

### Test Direct Flow
1. Go to base URL (no parameters)
2. Enter test email
3. Submit form (no code)
4. Should see regular page
5. Check Airtable: Promoter should be `direct`

---

## Cost

**Total cost: $0**
- GitHub Pages: Free
- QR code generation: Free (local script)
- Airtable: Free tier (50,000 records)
- No paid APIs needed

---

## Summary

**What you get:**
- ✅ 25 unique guest list passes with QR codes
- ✅ 6 promoter tracking QR codes
- ✅ Automatic email collection
- ✅ Instant party info reveal (no email service needed)
- ✅ Promoter attribution tracking
- ✅ Two-tier system (VIP vs regular)
- ✅ 24-hour redemption window
- ✅ Free hosting
- ✅ MS Paint 90s aesthetic
- ✅ Future NFT migration path

**Perfect for:**
- Underground parties
- Warehouse raves
- Limited capacity events
- Promoter accountability
- Building your mailing list
