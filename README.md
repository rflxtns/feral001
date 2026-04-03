# Taking Mime Redemption System

Non-blockchain redeemable collectibles with future blockchain migration path.

---

## Overview

**Phase 1 (Now):** Simple database-backed redemption system
- Guest scans QR code
- Claims collectible via email
- Receives digital certificate/image
- All tracked in database

**Phase 2 (Future):** Migrate to blockchain NFTs
- Use existing redemption database
- Mint NFTs for all redeemed passes
- Send NFTs to wallet addresses
- Retain proof of early redemption

---

## Why This Approach Works

✅ **Launch fast** - No blockchain infrastructure needed for event
✅ **Lower barrier** - Guests don't need crypto wallets initially
✅ **Future-proof** - Database tracks who redeemed what
✅ **Retroactive NFTs** - Can airdrop real NFTs later
✅ **Progressive enhancement** - Upgrade existing collectibles to blockchain

---

## Database Schema

```json
{
  "passNumber": "1/25",
  "uniqueCode": "V1StGXR8_Z5j",
  "redeemUrl": "https://rflxtns.com/redeem?code=V1StGXR8_Z5j",
  "redeemed": true,
  "redeemedAt": "2026-03-12T20:30:00Z",
  "redeemedBy": "user@example.com",
  "walletAddress": null,  // Added later when migrating to blockchain
  "nftContractAddress": null,  // Added when minted
  "nftTokenId": null,  // Added when minted
  "blockchainMinted": false  // Flag for migration status
}
```

---

## Migration Path to Blockchain

### Step 1: Collect Wallet Addresses (Later)

Send email to all redeemers:
```
Subject: Upgrade Your Taking Mime Collectible to NFT

Your Taking Mime guest list pass (#X/25) can now be upgraded to a blockchain NFT.

1. Connect your wallet: [Link]
2. Verify your email
3. We'll airdrop your NFT

No gas fees. We cover the cost.
```

### Step 2: Mint NFTs

```javascript
// Example: Batch mint all redeemed passes to NFTs
import { createPublicClient, createWalletClient } from 'viem';

const redeemedPasses = db.prepare('SELECT * FROM passes WHERE redeemed = true').all();

for (const pass of redeemedPasses) {
  if (!pass.walletAddress) continue; // Skip if no wallet provided

  // Mint NFT (pseudo-code)
  const tokenId = await mintNFT({
    to: pass.walletAddress,
    metadata: {
      name: `Taking Mime Guest List #${pass.passNumber}`,
      description: 'Redeemable guest list pass from RFLXTNS Taking Mime event',
      image: `https://rflxtns.com/collectibles/${pass.uniqueCode}.png`,
      attributes: [
        { trait_type: 'Pass Number', value: pass.passNumber },
        { trait_type: 'Redeemed Date', value: pass.redeemedAt },
        { trait_type: 'Event', value: 'Taking Mime' }
      ]
    }
  });

  // Update database
  db.prepare(`
    UPDATE passes
    SET nftTokenId = ?, blockchainMinted = true
    WHERE uniqueCode = ?
  `).run(tokenId, pass.uniqueCode);
}
```

### Step 3: Add Blockchain Features

Once migrated, users can:
- View NFT in wallet (MetaMask, Rainbow, etc.)
- Trade on OpenSea/marketplaces (if you enable)
- Use as proof for future RFLXTNS events
- Access token-gated content

---

## Recommended Blockchain Stack (Future)

**Layer 2 Solutions (Low Gas Fees):**
- **Base** - Coinbase L2, easy onboarding
- **Polygon** - Established, low fees
- **Zora** - Built for creators/artists
- **Optimism** - Fast, cheap transactions

**NFT Standards:**
- **ERC-721** - Standard NFT (1 per pass)
- **ERC-1155** - Multi-edition (if doing different tiers)

**Tools/Services:**
- **thirdweb** - Easy NFT minting SDK
- **Crossmint** - Gasless minting, email-based wallets
- **Manifold** - Creator-owned smart contracts
- **Zora Protocol** - Open-source NFT infrastructure

---

## Quick Start (Now)

### 1. Install Dependencies

```bash
cd redemption-system
pnpm install
```

### 2. Generate QR Codes

```bash
pnpm run generate
```

This creates:
- `./qr-codes/` - 25 QR code images
- `./passes.json` - Redemption database
- `./passes.csv` - Spreadsheet backup

### 3. Add QR Codes to Pass Designs

Use QR code images in your guest list pass designs (Prompt 10).

### 4. Deploy Redemption Page

Option A: **Static (Simplest)**
- Upload `redeem.html` to your hosting
- QR codes link to: `https://rflxtns.com/redeem.html?code=XXXX`
- Use Airtable webhook to track redemptions

Option B: **Serverless Function**
- Deploy to Vercel/Cloudflare Workers
- Add API route for `/api/redeem`
- Use SQLite/D1 database

### 5. Track Redemptions

Import `passes.csv` to Airtable/Google Sheets and track:
- Who redeemed (email)
- When they redeemed
- Wallet address (added later)
- NFT status (added later)

---

## Migration Timeline Example

**Event Night (Week 1):**
- Distribute 25 guest list passes with QR codes
- Guests redeem via simple web page
- Receive digital collectible image

**Post-Event (Week 2-4):**
- Send thank you email with digital collectibles
- Gather feedback, build community

**Infrastructure Build (Month 2-3):**
- Set up blockchain infrastructure
- Create smart contract for NFTs
- Test minting process

**Migration (Month 4):**
- Email all redeemers: "Upgrade to NFT"
- Collect wallet addresses
- Batch mint NFTs
- Airdrop to wallets

**Future Events:**
- NFT holders get priority access
- Build on-chain proof of attendance history
- Token-gated RFLXTNS community

---

## Example Migration Email

```
Subject: Your Taking Mime Pass is Now an NFT 🎭

Hey [Name],

Remember that Taking Mime guest list pass you redeemed (#X/25)?

We've upgraded it to a blockchain NFT - and you're getting it for free.

WHY THIS MATTERS:
• Proof you were at the first Taking Mime event
• Priority access to future RFLXTNS events
• Tradeable collectible (if you want)
• Own a piece of RFLXTNS history

CLAIM YOUR NFT (3 easy steps):
1. Click here: [Claim Link]
2. Connect your wallet (we'll help you set one up if needed)
3. Done. NFT will appear in your wallet instantly.

NO GAS FEES. We cover it.

This is optional - your original digital collectible still works.
But if you want the blockchain version, claim by [Date].

Questions? Reply to this email.

- RFLXTNS Team
```

---

## Benefits of This Approach

**For Event Night:**
- ✅ No technical complexity
- ✅ Works for non-crypto users
- ✅ Fast redemption
- ✅ No gas fees
- ✅ No wallet required

**For Future:**
- ✅ Complete redemption history preserved
- ✅ Easy blockchain migration
- ✅ Retroactive NFT airdrops
- ✅ Build on-chain community
- ✅ Progressive enhancement

**For Users:**
- ✅ Get collectible immediately
- ✅ Upgrade to NFT when ready
- ✅ No forced crypto onboarding
- ✅ Own both versions

---

## Next Steps

1. ✅ Generate 25 QR codes (`pnpm run generate`)
2. ✅ Create guest list pass designs with QR codes
3. ✅ Set up simple redemption page
4. ✅ Test redemption flow
5. ⏳ Host event, distribute passes
6. ⏳ Track redemptions in database
7. ⏳ Build blockchain infrastructure (later)
8. ⏳ Migrate to NFTs (later)

The database you build now becomes your source of truth for future NFT minting.

---

**Questions? Check `/REDEMPTION-SYSTEM.md` for technical details.**
