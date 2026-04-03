#!/usr/bin/env bun
/**
 * Generate 25 unique QR codes for Taking Mime guest list passes
 * Each QR code links to a unique redemption URL
 */

import QRCode from 'qrcode';
import { nanoid } from 'nanoid';
import { writeFileSync, mkdirSync, readFileSync, existsSync } from 'fs';

const EVENT_NAME = 'taking-mime';
const TOTAL_PASSES = 99;
const BASE_URL = 'https://rflxtns.github.io/taking-mime003';

// Reuse existing host PID if passes.json exists, otherwise generate new one
let HOST_PROMOTER_ID;
try {
  const existingPasses = JSON.parse(readFileSync('./passes.json', 'utf-8'));
  HOST_PROMOTER_ID = existingPasses[0]?.promoter || nanoid(8);
  console.log(`\n♻️  Reusing existing host PID: ${HOST_PROMOTER_ID}\n`);
} catch {
  HOST_PROMOTER_ID = nanoid(8);
  console.log(`\n✨ Generated new host PID: ${HOST_PROMOTER_ID}\n`);
}

// Create output directory
mkdirSync('./qr-codes', { recursive: true });

const passes = [];
const used4DigitCodes = new Set(); // Track used 4-digit codes

console.log(`\n🎨 TAKING MIME QR CODE GENERATOR 🎨\n`);
console.log(`Generating ${TOTAL_PASSES} guest list QR codes + 1 regular flyer QR...\n`);

// Generate unique 4-character code (letters only, A-Z)
function generateUnique4DigitCode() {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let fourChar;
  let attempts = 0;

  do {
    // Generate 4 random letters
    fourChar = '';
    for (let i = 0; i < 4; i++) {
      fourChar += letters.charAt(Math.floor(Math.random() * letters.length));
    }
    attempts++;

    if (attempts > 10000) {
      throw new Error('Could not generate unique 4-character code after 10000 attempts');
    }
  } while (used4DigitCodes.has(fourChar));

  used4DigitCodes.add(fourChar);
  return fourChar;
}

for (let i = 1; i <= TOTAL_PASSES; i++) {
  const fourDigitCode = generateUnique4DigitCode();
  const uniqueCode = fourDigitCode + nanoid(8); // Full code: 4 letters + 8 alphanumeric
  const passNumber = `${i}/${TOTAL_PASSES}`;
  const redeemUrl = `${BASE_URL}?cid=${uniqueCode}&pid=${HOST_PROMOTER_ID}`;

  // Generate QR code as PNG
  await QRCode.toFile(`./qr-codes/pass-${i}-of-${TOTAL_PASSES}.png`, redeemUrl, {
    width: 400,
    margin: 1,
    color: {
      dark: '#000000',
      light: '#FFFFFF'
    }
  });

  // Save pass info
  passes.push({
    number: passNumber,
    code: uniqueCode,
    displayCode: fourDigitCode, // 4-digit code shown on pass
    promoter: HOST_PROMOTER_ID,
    redeemUrl: redeemUrl,
    redeemed: false,
    redeemedBy: null,
    redeemedAt: null
  });

  console.log(`✓ ${passNumber} - Display: ${fourDigitCode}`);
  console.log(`  URL: ${redeemUrl}`);
}

// Generate PROMOTER FLYER QRs (tracked by promoter ID)
console.log(`\n📢 Generating promoter flyer QRs...`);

// Generate 36 promoter tracking codes with abstract IDs
const promoters = Array.from({ length: 36 }, (_, i) => ({
  id: nanoid(8), // Short abstract ID like "x4K9mL2p"
  name: `Promoter ${i + 1}`
}));

const promoterCodes = [];

for (const promoter of promoters) {
  const promoterUrl = `${BASE_URL}?pid=${promoter.id}`;

  await QRCode.toFile(`./qr-codes/promoter-${promoter.id}.png`, promoterUrl, {
    width: 400,
    margin: 1,
    color: {
      dark: '#000000',
      light: '#FFFFFF'
    }
  });

  promoterCodes.push({
    promoterId: promoter.id,
    promoterName: promoter.name,
    qrFile: `promoter-${promoter.id}.png`,
    redeemUrl: promoterUrl,
  });

  console.log(`✓ ${promoter.name} (PID: ${promoter.id})`);
  console.log(`  URL: ${promoterUrl}`);
}

// Save promoter tracking
writeFileSync('./promoter-codes.json', JSON.stringify(promoterCodes, null, 2));

// Save passes database as JSON
writeFileSync('./passes.json', JSON.stringify(passes, null, 2));

// Save as CSV for spreadsheet import
const csv = [
  'Number,Code,Promoter,Redeem URL,Redeemed,Redeemed By,Redeemed At',
  ...passes.map(p => `${p.number},${p.code},${p.promoter},${p.redeemUrl},${p.redeemed},,`)
].join('\n');

writeFileSync('./passes.csv', csv);

console.log(`\n✅ Generated ${TOTAL_PASSES} guest list QR codes + ${promoters.length} promoter QR codes!`);
console.log(`\n📁 Files created:`);
console.log(`   ./qr-codes/pass-1-of-${TOTAL_PASSES}.png through pass-${TOTAL_PASSES}-of-${TOTAL_PASSES}.png (Guest list)`);
console.log(`   ./qr-codes/promoter-*.png (${promoters.length} promoter flyers)`);
console.log(`   ./passes.json (Database)`);
console.log(`   ./passes.csv (Spreadsheet import)`);
console.log(`\n🔗 URL Format:`);
console.log(`   Guest list: ${BASE_URL}?cid=[UNIQUE-CODE]&pid=${HOST_PROMOTER_ID}`);
console.log(`   Promoters: ${BASE_URL}?pid=[PROMOTER-ID]`);
console.log(`\n🎫 Host PID (Guest List):`);
console.log(`   ${HOST_PROMOTER_ID} ← All ${TOTAL_PASSES} guest list passes use this PID`);
console.log(`   In Airtable: Mark pid=${HOST_PROMOTER_ID} as "Host" or "Guest List"`);
console.log(`\n📋 Next steps:`);
console.log(`1. Update BASE_URL in generate-qr-codes.js with your GitHub Pages URL`);
console.log(`2. Upload redeem-instant.html to GitHub Pages as index.html`);
console.log(`3. Run: bun run generate-from-svg (to create pass cards)`);
console.log(`4. Run: bun run generate-promoter-flyers (to create promoter flyers)`);
console.log(`5. (Optional) Import passes.csv to Airtable for tracking`);
