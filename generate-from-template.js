#!/usr/bin/env bun
/**
 * Generate 25 pass cards from your designed template
 *
 * Workflow:
 * 1. You design ONE complete pass card: master-template.svg
 * 2. This script creates 25 versions with:
 *    - Hue rotation (different color for each)
 *    - Unique QR code embedded for each pass
 */

import { writeFileSync, mkdirSync, readFileSync, existsSync } from 'fs';

// Configuration
const MASTER_TEMPLATE = './master-template.svg'; // Your designed template
const QR_PLACEHOLDER_ID = 'qr-code-placeholder'; // ID you'll add to your template
const TOTAL_PASSES = 25;
const HUE_SHIFT_PER_PASS = 14.4; // 360° / 25 = 14.4° per pass

// Create output directory
mkdirSync('./pass-cards-final', { recursive: true });

console.log('\n🎨 PASS CARD GENERATOR FROM YOUR TEMPLATE 🎨\n');

// Check if master template exists
if (!existsSync(MASTER_TEMPLATE)) {
  console.error(`❌ ERROR: ${MASTER_TEMPLATE} not found!`);
  console.log('\n📋 Setup Instructions:');
  console.log('1. Design your complete pass card as master-template.svg');
  console.log('2. Add a placeholder for the QR code:');
  console.log('   <rect id="qr-code-placeholder" x="70" y="140" width="350" height="350" fill="#CCCCCC" />');
  console.log('3. Run this script again\n');
  process.exit(1);
}

console.log('✓ Found master template\n');
console.log('Generating 25 pass cards with hue rotation + unique QR codes...\n');

// Read master template
const masterTemplate = readFileSync(MASTER_TEMPLATE, 'utf-8');

// Generate each pass
for (let i = 1; i <= TOTAL_PASSES; i++) {
  const passNumber = `${i}/25`;
  generatePassFromTemplate(i, passNumber, masterTemplate);
  console.log(`✓ Generated pass ${passNumber}`);
}

console.log(`\n✅ Generated ${TOTAL_PASSES} pass cards!`);
console.log(`📁 Saved to: ./pass-cards-final/`);
console.log('\nReady to distribute!');

/**
 * Generate a single pass card from template
 */
function generatePassFromTemplate(passNum, passNumber, template) {
  // Calculate hue rotation
  const hueRotation = (passNum - 1) * HUE_SHIFT_PER_PASS;

  // Load QR code as base64
  let qrDataUri = '';
  try {
    const qrBuffer = readFileSync(`./qr-codes/pass-${passNum}-of-25.png`);
    qrDataUri = `data:image/png;base64,${qrBuffer.toString('base64')}`;
  } catch (e) {
    console.warn(`  ⚠ QR code not found for pass ${passNum}`);
    return;
  }

  // Create SVG with hue rotation filter
  let svg = template;

  // Add hue rotation filter to defs (if not already there)
  if (!svg.includes(`filter id="hueRotate${passNum}"`)) {
    const filterDef = `
  <filter id="hueRotate${passNum}">
    <feColorMatrix type="hueRotate" values="${hueRotation}" />
  </filter>`;

    // Insert filter before </defs>
    if (svg.includes('</defs>')) {
      svg = svg.replace('</defs>', `${filterDef}\n  </defs>`);
    } else if (svg.includes('<svg')) {
      // No defs section, create one
      svg = svg.replace('<svg', `<svg>\n  <defs>${filterDef}\n  </defs>`);
    }
  }

  // Apply hue rotation to root SVG or specific group
  // Option 1: Apply to entire SVG (affects everything)
  svg = svg.replace(
    /<svg([^>]*)>/,
    `<svg$1 filter="url(#hueRotate${passNum})">`
  );

  // Replace QR code placeholder with actual QR
  if (svg.includes(`id="${QR_PLACEHOLDER_ID}"`)) {
    // Find the placeholder and replace with image
    svg = svg.replace(
      new RegExp(`<rect\\s+id="${QR_PLACEHOLDER_ID}"[^>]*\\/>`, 'g'),
      `<image id="${QR_PLACEHOLDER_ID}" href="${qrDataUri}" x="70" y="140" width="350" height="350" />`
    );

    // Also handle <rect>...</rect> format
    svg = svg.replace(
      new RegExp(`<rect\\s+id="${QR_PLACEHOLDER_ID}"[^>]*>[^<]*<\\/rect>`, 'g'),
      `<image id="${QR_PLACEHOLDER_ID}" href="${qrDataUri}" x="70" y="140" width="350" height="350" />`
    );
  } else {
    // No placeholder found, append QR code
    console.warn(`  ⚠ No placeholder found in template for pass ${passNum}`);
  }

  // Save
  writeFileSync(`./pass-cards-final/pass-${passNum}-of-25.svg`, svg);
}
