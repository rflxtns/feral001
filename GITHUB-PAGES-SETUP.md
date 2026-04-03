# GitHub Pages Setup Guide

## What You're Uploading

You need to upload the **redemption website** to GitHub Pages. This is the page people see when they scan QR codes.

## Quick Setup

### 1. Create GitHub Repository

```bash
# In a separate folder (NOT this redemption-system folder)
mkdir taking-mime
cd taking-mime
git init
```

### 2. Copy the Redemption Page

Copy **ONE FILE** from this project:

```bash
cp /path/to/redemption-system/redeem-instant.html index.html
```

### 3. Update the File

Edit `index.html` and update the Airtable webhook URL (if tracking):

```javascript
// Around line 150:
const AIRTABLE_WEBHOOK = 'YOUR-AIRTABLE-WEBHOOK-URL';
```

### 4. Push to GitHub

```bash
git add index.html
git commit -m "Add redemption page"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/taking-mime.git
git push -u origin main
```

### 5. Enable GitHub Pages

1. Go to repository on GitHub
2. **Settings** → **Pages**
3. Source: **main** branch
4. Click **Save**

Site URL: `https://YOUR-USERNAME.github.io/taking-mime`

## Update QR Code Base URL

In `generate-qr-codes.js`:

```javascript
const BASE_URL = 'https://YOUR-USERNAME.github.io/taking-mime';
```

Then regenerate:

```bash
bun run generate
```

## URL Structure

**Guest List (99 passes):**
`?cid=ABC123&pid=aNEClFKV`
- All 99 guest list passes share the same abstract 8-character PID
- In Airtable, mark this PID as "Host" to identify guest list entries

**Promoter Flyers (20 different):**
`?pid=LDGJF_fm`, `?pid=Cq0DNo-9`, etc.
- Each promoter has unique 8-character PID
- Check `promoter-codes.json` for mapping

**Direct:**
No parameters or `?pid=direct`

## Files to Upload

✅ **ONLY:** `index.html`

❌ **DON'T:** QR codes, pass cards, scripts, passes.json

## Testing

1. Visit your GitHub Pages URL
2. Scan guest list QR → VIP page
3. Scan promoter QR → regular page
4. Both reveal party location

