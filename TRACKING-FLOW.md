# Tracking Flow Diagram

## What Gets Tracked

```
┌─────────────────────────────────────────────────────────┐
│                    USER JOURNEY                         │
└─────────────────────────────────────────────────────────┘

1. USER SCANS QR CODE
   ↓
   Opens: https://username.github.io/taking-mime?cid=ABCD1234&pid=h7IO_uGf
   ↓
   ┌──────────────────────────────────────┐
   │ TRACKING EVENT #1: SCAN              │
   │                                      │
   │ Sent to Airtable immediately:        │
   │ • cid: "ABCD1234"                    │
   │ • pid: "h7IO_uGf"                    │
   │ • timestamp: "2026-03-13T19:30:00Z"  │
   │ • eventType: "scan"                  │
   └──────────────────────────────────────┘
   ↓
   Page loads, shows form


2. USER ENTERS EMAIL & SUBMITS
   ↓
   Types: user@example.com
   ↓
   Clicks: "UNLOCK PARTY INFO"
   ↓
   ┌──────────────────────────────────────┐
   │ TRACKING EVENT #2: EMAIL             │
   │                                      │
   │ Sent to Airtable on submit:          │
   │ • email: "user@example.com"          │
   │ • cid: "ABCD1234"                    │
   │ • pid: "h7IO_uGf"                    │
   │ • timestamp: "2026-03-13T19:31:15Z"  │
   │ • eventType: "email_submission"      │
   └──────────────────────────────────────┘
   ↓
   Party info revealed!
```

## Different Scenarios

### Guest List Pass
```
QR Code URL: ?cid=ABCD1234&pid=h7IO_uGf

SCAN LOGGED:
  cid: "ABCD1234"  ← Guest list code
  pid: "h7IO_uGf" ← Host PID (see HOST-PID.txt)

EMAIL LOGGED:
  email: "user@example.com"
  cid: "ABCD1234"
  pid: "h7IO_uGf"
```

### Promoter Flyer
```
QR Code URL: ?pid=r17L2icB

SCAN LOGGED:
  cid: "none"      ← No guest list code
  pid: "r17L2icB" ← Promoter 1 (see promoter-codes.json)

EMAIL LOGGED:
  email: "user@example.com"
  cid: "none"
  pid: "r17L2icB"
```

### Direct Traffic (No QR)
```
URL: https://username.github.io/taking-mime

SCAN LOGGED:
  cid: "none"
  pid: "direct"  ← Found page directly

EMAIL LOGGED:
  email: "user@example.com"
  cid: "none"
  pid: "direct"
```

## Why This Is Useful

### Scenario 1: High Scans, Low Emails
```
Scans: 100
Emails: 30

Problem: 70% drop-off
Solution: Make form simpler, better copy
```

### Scenario 2: Compare Promoters
```
Promoter 1 (r17L2icB):
  Scans: 50
  Emails: 40
  Conversion: 80% ⭐

Promoter 2 (HGRIQMti):
  Scans: 50
  Emails: 15
  Conversion: 30% ⚠️

Insight: Promoter 1 has better quality audience
```

### Scenario 3: Guest List Performance
```
Guest List (pid=h7IO_uGf):
  Scans: 80
  Emails: 75
  Conversion: 93% 🔥

Regular Flyers (all other pids):
  Scans: 120
  Emails: 60
  Conversion: 50%

Insight: Guest list has higher engagement
```

## Timeline Example

```
19:00 - Scan #1 (Guest list: ABCD, pid=h7IO_uGf)
19:01 - Email #1 (user1@email.com, cid=ABCD, pid=h7IO_uGf)
19:05 - Scan #2 (Promoter 1: none, pid=r17L2icB)
19:06 - Email #2 (user2@email.com, cid=none, pid=r17L2icB)
19:10 - Scan #3 (Guest list: EFGH, pid=h7IO_uGf)
19:11 - Scan #4 (Direct: none, pid=direct)
19:12 - Email #3 (user3@email.com, cid=EFGH, pid=h7IO_uGf)
       ↑ Scan #4 didn't convert (no email)
```

## What You Can Answer

**Questions you can answer with this data:**

1. How many people scanned each QR code?
2. Which promoter brought the most people?
3. What's the scan-to-email conversion rate?
4. How many guest list passes were used?
5. What time did most people scan?
6. Which source (guest list vs promoters) performs better?
7. How many people dropped off without submitting email?
8. Which specific guest list pass got scanned? (by cid)

**Questions you CANNOT answer:**

- Who scanned without submitting email (no email address)
- Exact location of scan (no GPS data)
- How many times same person scanned (unless they submit email twice)
