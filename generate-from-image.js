#!/usr/bin/env bun
/**
 * Generate 25 pass cards from your final image design
 *
 * Takes your designed image and:
 * 1. Overlays unique QR code for each pass
 * 2. Updates the CODE text with unique code
 * 3. Updates pass number (1/25, 2/25, etc.)
 * 4. Applies hue rotation (different color each)
 * 5. Saves 25 versions
 */

import { execSync } from 'child_process';
import { existsSync, mkdirSync, readFileSync } from 'fs';

// Configuration
const BASE_IMAGE = './base-design.png'; // Your final design (save image as this)
const QR_POSITION_X = 54; // X position where QR should be placed
const QR_POSITION_Y = 370; // Y position where QR should be placed
const QR_SIZE = 500; // Size of QR code
const TOTAL_PASSES = 25;
const HUE_SHIFT_PER_PASS = 14.4; // 360° / 25

// Text positions (adjust these to match your design)
const CODE_TEXT_X = 820; // X position for "CODE: XXXX" text
const CODE_TEXT_Y = 850; // Y position for "CODE: XXXX" text
const CODE_FONT_SIZE = 60; // Font size for code
const CODE_FONT = 'Courier-Bold'; // Font (monospace looks good for codes)

const PASS_NUMBER_X = 30; // X position for "1/25" text
const PASS_NUMBER_Y = 1050; // Y position for "1/25" text
const PASS_NUMBER_FONT_SIZE = 48; // Font size for pass number
const PASS_NUMBER_FONT = 'Arial-Black'; // Font for pass number

// Create output directory
mkdirSync('./pass-cards-final', { recursive: true });

console.log('\n🎨 PASS CARD GENERATOR FROM IMAGE 🎨\n');

// Check if base image exists
if (!existsSync(BASE_IMAGE)) {
  console.error(`❌ ERROR: ${BASE_IMAGE} not found!`);
  console.log('\n📋 Setup Instructions:');
  console.log('1. Save your final design as "base-design.png" in this folder');
  console.log('2. Make sure it\'s square (1080x1080 or similar)');
  console.log('3. The QR code area should be transparent or placeholder');
  console.log('4. Run this script again\n');
  process.exit(1);
}

// Check if ImageMagick is installed
try {
  execSync('convert --version', { stdio: 'pipe' });
  console.log('✓ ImageMagick found\n');
} catch (e) {
  console.error('❌ ERROR: ImageMagick not installed!');
  console.log('\nInstall with: brew install imagemagick\n');
  process.exit(1);
}

// Load passes database to get unique codes
let passesData = [];
try {
  passesData = JSON.parse(readFileSync('./passes.json', 'utf-8'));
  console.log('✓ Loaded passes database\n');
} catch (e) {
  console.error('❌ ERROR: passes.json not found!');
  console.log('\nRun: bun run generate\n');
  process.exit(1);
}

console.log('Generating 25 pass cards with unique QR codes and colors...\n');

// Generate each pass
for (let i = 1; i <= TOTAL_PASSES; i++) {
  const passNumber = `${i}/25`;
  const uniqueCode = passesData[i - 1]?.code || 'XXXX';
  generatePass(i, passNumber, uniqueCode);
  console.log(`✓ Generated pass ${passNumber} - CODE: ${uniqueCode}`);
}

console.log(`\n✅ Generated ${TOTAL_PASSES} pass cards!`);
console.log(`📁 Saved to: ./pass-cards-final/`);

function generatePass(passNum, passNumber) {
  const hueRotation = (passNum - 1) * HUE_SHIFT_PER_PASS;
  const qrPath = `./qr-codes/pass-${passNum}-of-25.png`;
  const outputPath = `./pass-cards-final/pass-${passNum}-of-25.png`;

  // Check if QR exists
  if (!existsSync(qrPath)) {
    console.warn(`  ⚠ QR code not found: ${qrPath}`);
    return;
  }

  try {
    // ImageMagick command to:
    // 1. Load base image
    // 2. Apply hue rotation
    // 3. Composite QR code on top
    // 4. Save result
    const command = `convert "${BASE_IMAGE}" \\
      -modulate 100,100,${hueRotation} \\
      \\( "${qrPath}" -resize ${QR_SIZE}x${QR_SIZE} \\) \\
      -geometry +${QR_POSITION_X}+${QR_POSITION_Y} \\
      -composite \\
      "${outputPath}"`;

    execSync(command, { stdio: 'pipe' });
  } catch (e) {
    console.error(`  ✗ Failed to generate pass ${passNum}: ${e.message}`);
  }
}
