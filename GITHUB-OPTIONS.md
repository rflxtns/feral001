# GitHub Pages - URL Options

You have 2 options for hosting:

---

## Option 1: Subdirectory (Recommended)

**Repo name:** `taking-mime`
**URL:** `https://username.github.io/taking-mime/`

**Pros:**
- ✅ Keeps this project isolated
- ✅ Can use your root site (`username.github.io`) for other things
- ✅ Easy to manage multiple events
- ✅ Can delete repo later without affecting other sites

**Setup:**
1. Create repo named `taking-mime`
2. Upload `redeem-instant.html` as `index.html`
3. Enable Pages on `main` branch
4. Done! Site at `username.github.io/taking-mime/`

**QR codes link to:**
```
https://username.github.io/taking-mime/?code=ABC123
```

---

## Option 2: Root Site (Simpler URL)

**Repo name:** `username.github.io` (replace `username` with YOUR actual username)
**URL:** `https://username.github.io/`

**Pros:**
- ✅ Shorter URL
- ✅ Cleaner looking
- ✅ No subdirectory in path

**Cons:**
- ❌ Uses your root GitHub Pages site
- ❌ Can only have ONE root site per account
- ❌ Harder to manage multiple projects

**Setup:**
1. Create repo named EXACTLY `username.github.io`
   - Example: If username is "rflxtns", repo must be "rflxtns.github.io"
2. Upload `redeem-instant.html` as `index.html`
3. Pages auto-enabled (no need to enable manually)
4. Done! Site at `username.github.io/`

**QR codes link to:**
```
https://username.github.io/?code=ABC123
```

---

## Which Should You Use?

**Use Option 1 (subdirectory)** if:
- You might want to host other projects on GitHub Pages
- You want to keep this event separate
- You might delete this after the event

**Use Option 2 (root site)** if:
- This is your only GitHub Pages site
- You want the shortest possible URL
- You don't plan to use `username.github.io` for anything else

**My recommendation:** Option 1 (subdirectory) - more flexible

---

## Update Generator Based on Your Choice

### If using Option 1 (subdirectory):

In `generate-qr-codes.js` line 9:
```javascript
const BASE_URL = 'https://username.github.io/taking-mime';
```

### If using Option 2 (root site):

In `generate-qr-codes.js` line 9:
```javascript
const BASE_URL = 'https://username.github.io';
```

---

## Examples

**Option 1 URLs:**
- Regular: `https://rflxtns.github.io/taking-mime/`
- With code: `https://rflxtns.github.io/taking-mime/?code=ABC123`

**Option 2 URLs:**
- Regular: `https://rflxtns.github.io/`
- With code: `https://rflxtns.github.io/?code=ABC123`

---

Both work exactly the same! Just pick which URL structure you prefer.
