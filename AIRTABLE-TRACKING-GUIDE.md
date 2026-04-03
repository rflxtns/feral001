# Airtable Tracking Setup Guide

## How Tracking Works

The system tracks **TWO separate events**:

### 1. QR Scan (Page Visit)
**When:** User scans QR code and page loads
**What's logged:**
- `cid` - The unique code (for guest list) or "none"
- `pid` - The promoter ID
- `timestamp` - When they scanned
- `eventType` - "scan"

### 2. Email Submission
**When:** User enters email and clicks submit
**What's logged:**
- `email` - Their email address
- `cid` - The unique code (for guest list) or "none"
- `pid` - The promoter ID
- `timestamp` - When they submitted
- `eventType` - "email_submission"

## Why Two Events?

This lets you track:
- **Scan conversion rate:** How many scans vs how many emails
- **Drop-off:** People who scanned but didn't submit email
- **Total reach:** Even if someone doesn't submit email, you know they scanned

## Airtable Setup

### Option 1: Two Separate Tables (Recommended)

**Table 1: Scans**
| Field | Type | Description |
|-------|------|-------------|
| cid | Single line text | Guest list code or "none" |
| pid | Single line text | Promoter ID or "direct" |
| timestamp | Date & time | When scanned |
| eventType | Single line text | Always "scan" |
| userAgent | Long text | Browser info (optional) |

**Table 2: Emails**
| Field | Type | Description |
|-------|------|-------------|
| email | Email | User's email |
| cid | Single line text | Guest list code or "none" |
| pid | Single line text | Promoter ID or "direct" |
| timestamp | Date & time | When submitted |
| eventType | Single line text | Always "email_submission" |

### Option 2: Single Table (Combined)

**Table: Events**
| Field | Type | Description |
|-------|------|-------------|
| eventType | Single select | "scan" or "email_submission" |
| email | Email | Only for email_submission |
| cid | Single line text | Guest list code or "none" |
| pid | Single line text | Promoter ID or "direct" |
| timestamp | Date & time | Event time |

## Create Airtable Webhooks

### For Option 1 (Two Tables):

1. **Create Scan Webhook:**
   - Go to Automations tab
   - Create new automation
   - Trigger: "When webhook received"
   - Action: "Create record" in Scans table
   - Map fields:
     ```
     cid → {cid}
     pid → {pid}
     timestamp → {timestamp}
     eventType → {eventType}
     ```
   - Copy webhook URL → This is your `AIRTABLE_SCAN_WEBHOOK`

2. **Create Email Webhook:**
   - Create another automation
   - Trigger: "When webhook received"
   - Action: "Create record" in Emails table
   - Map fields:
     ```
     email → {email}
     cid → {cid}
     pid → {pid}
     timestamp → {timestamp}
     eventType → {eventType}
     ```
   - Copy webhook URL → This is your `AIRTABLE_EMAIL_WEBHOOK`

### For Option 2 (Single Table):

1. **Create Single Webhook:**
   - Create one automation
   - Trigger: "When webhook received"
   - Action: "Create record" in Events table
   - Map all fields
   - Use this URL for BOTH webhook constants

## Update redeem-instant.html

Replace these lines:
```javascript
const AIRTABLE_SCAN_WEBHOOK = 'YOUR-AIRTABLE-SCAN-WEBHOOK-URL';
const AIRTABLE_EMAIL_WEBHOOK = 'YOUR-AIRTABLE-EMAIL-WEBHOOK-URL';
```

With your actual webhook URLs:
```javascript
const AIRTABLE_SCAN_WEBHOOK = 'https://hooks.airtable.com/workflows/v1/genericWebhook/...';
const AIRTABLE_EMAIL_WEBHOOK = 'https://hooks.airtable.com/workflows/v1/genericWebhook/...';
```

## Understanding Your Data

### Guest List Pass Scanned
```
cid: "ZEDNewR-46ji"
pid: "h7IO_uGf"
```
- This is a guest list pass (has cid)
- pid "h7IO_uGf" is the host PID (check HOST-PID.txt)

### Promoter Flyer Scanned
```
cid: "none"
pid: "r17L2icB"
```
- This is a promoter flyer (no cid)
- Check `promoter-codes.json` to see which promoter

### Direct Traffic
```
cid: "none"
pid: "direct"
```
- Someone found the page directly (not from QR)

## Analysis Examples

### Conversion Rate
```
Total Scans: 150
Total Emails: 100
Conversion: 66.7%
```

### By Source
```
Guest List Scans (pid=h7IO_uGf): 80
Promoter 1 Scans (pid=r17L2icB): 45
Promoter 2 Scans (pid=HGRIQMti): 25
```

### Email Collection by Source
```
Guest List Emails: 60/80 (75%)
Promoter 1 Emails: 30/45 (66%)
Promoter 2 Emails: 10/25 (40%)
```

## Testing

1. Open your redemption page with test parameters:
   ```
   https://your-username.github.io/taking-mime?cid=TEST1234&pid=TESTPID
   ```

2. Check Airtable Scans table - should see new record

3. Submit email on the page

4. Check Airtable Emails table - should see new record

5. Verify both records have correct cid and pid

## Privacy Note

- Only store what you need
- Make sure users know you're collecting data
- Consider GDPR/privacy laws in your region
- Add privacy policy if collecting emails

## No Airtable? Alternatives

If you don't want to use Airtable:

**Google Sheets:**
- Use Google Apps Script with web app
- Create POST endpoint that writes to sheet

**Simple Logging:**
- Remove tracking calls entirely
- Page still works, just no analytics

**Your Own Database:**
- Replace webhook URLs with your API endpoint
- Handle POST requests however you want
