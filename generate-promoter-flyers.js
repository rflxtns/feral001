#!/usr/bin/env bun
/**
 * Generate 20 unique promoter flyer variations
 *
 * Workflow:
 * 1. Design 6x4 flyer in Affinity Designer
 * 2. Add QR placeholder rectangle named "qr-placeholder"
 * 3. Add text placeholder "{{PROMOTER_ID}}" where you want the indicator (like "1A")
 * 4. Export as SVG: promoter-flyer-base.svg
 * 5. Run this script
 * 6. Get 20 versions with unique promoter QR codes and IDs
 */

import { writeFileSync, mkdirSync, readFileSync, existsSync } from 'fs';

// Configuration
const BASE_SVG = './promoter-flyer-base.svg';
const QR_PLACEHOLDER_ID = 'qr-placeholder';
const TOTAL_FLYERS = 36;

// Promoter ID format: 1A, 2A, 3A... 20A
const ID_PREFIX = ''; // Empty for just numbers, or add letter
const ID_SUFFIX = 'A'; // Suffix letter

// Create output directory
mkdirSync('./promoter-flyers-svg', { recursive: true });

console.log('\n📢 PROMOTER FLYER GENERATOR 📢\n');

/**
 * Convert hue rotation to hex color
 * Uses full saturation and medium lightness for vibrant colors
 */
function hueToHex(hue) {
  const h = hue / 60;
  const c = 1; // Full saturation
  const x = 1 - Math.abs((h % 2) - 1);

  let r, g, b;
  if (h >= 0 && h < 1) { r = c; g = x; b = 0; }
  else if (h >= 1 && h < 2) { r = x; g = c; b = 0; }
  else if (h >= 2 && h < 3) { r = 0; g = c; b = x; }
  else if (h >= 3 && h < 4) { r = 0; g = x; b = c; }
  else if (h >= 4 && h < 5) { r = x; g = 0; b = c; }
  else { r = c; g = 0; b = x; }

  // Convert to RGB (0-255) with medium lightness
  const toRGB = (val) => Math.round(val * 255);
  const hex = (val) => toRGB(val).toString(16).padStart(2, '0');

  return `#${hex(r)}${hex(g)}${hex(b)}`;
}


// Check if base SVG exists
if (!existsSync(BASE_SVG)) {
  console.error(`❌ ERROR: ${BASE_SVG} not found!`);
  console.log('\n📋 Setup Instructions:');
  console.log('1. Design your 6x4 flyer in Affinity Designer');
  console.log('   - Size: 1800x1200 pixels (6:4 ratio) or similar');
  console.log('2. Add QR placeholder:');
  console.log('   - Draw rectangle where QR should go');
  console.log('   - Rename layer to "qr-placeholder"');
  console.log('3. Add promoter ID placeholder:');
  console.log('   - Type "{{PROMOTER_ID}}" where you want the indicator');
  console.log('   - Bottom right corner is typical');
  console.log('4. Export as SVG: promoter-flyer-base.svg');
  console.log('5. Run this script again\n');
  process.exit(1);
}

console.log('✓ Found base flyer design\n');

// Load promoter codes database
let promoterCodes = [];
try {
  promoterCodes = JSON.parse(readFileSync('./promoter-codes.json', 'utf-8'));
  console.log('✓ Loaded promoter codes database\n');

  if (promoterCodes.length < TOTAL_FLYERS) {
    console.warn(`⚠️  Only ${promoterCodes.length} promoter codes available, need ${TOTAL_FLYERS}`);
    console.log('Run: bun run generate (and update TOTAL_FLYERS in generate-qr-codes.js)\n');
  }
} catch (e) {
  console.error('❌ ERROR: promoter-codes.json not found!');
  console.log('\nRun: bun run generate\n');
  process.exit(1);
}

console.log(`Generating ${Math.min(TOTAL_FLYERS, promoterCodes.length)} promoter flyers...\n`);

// Read base SVG
const baseSvg = readFileSync(BASE_SVG, 'utf-8');

// Check for placeholder (handle split text elements from Affinity)
const hasIdPlaceholder = baseSvg.includes('{{') && baseSvg.includes('PROMOTER_ID');
if (!hasIdPlaceholder) {
  console.warn('⚠️  WARNING: {{PROMOTER_ID}} placeholder not found!');
  console.log('   Add "{{PROMOTER_ID}}" as text where you want the indicator (e.g., bottom right)\n');
}

// Generate each flyer and track info
const limit = Math.min(TOTAL_FLYERS, promoterCodes.length);
const flyerReference = [];

for (let i = 1; i <= limit; i++) {
  const promoterId = `${ID_PREFIX}${i}${ID_SUFFIX}`;
  const promoterData = promoterCodes[i - 1];
  const hueShift = (i - 1) * (360 / TOTAL_FLYERS);

  generateFlyer(i, promoterId, promoterData, baseSvg);

  // Track flyer info
  const hexColor = hueToHex(hueShift);

  flyerReference.push({
    flyerId: promoterId,
    pid: promoterData.promoterId,
    pidShort: promoterData.promoterId.substring(0, 4),
    url: promoterData.redeemUrl,
    hueRotation: Math.round(hueShift),
    hexColor: hexColor,
    qrFile: promoterData.qrFile,
    svgFile: `promoter-flyer-${promoterId}.svg`
  });

  console.log(`✓ Generated flyer ${promoterId} - PID: ${promoterData.promoterId} - Color: ${hexColor} (${Math.round(hueShift)}°)`);
}

// Save reference file
writeFileSync('./promoter-flyers-reference.json', JSON.stringify(flyerReference, null, 2));

console.log(`\n✅ Generated ${limit} promoter flyers!`);
console.log(`📁 Saved to: ./promoter-flyers-svg/`);
console.log(`📄 Reference: ./promoter-flyers-reference.json`);
console.log('\nConvert to PNG: bun run convert-promoter-flyers');

/**
 * Generate a single promoter flyer
 */
function generateFlyer(flyerNum, promoterId, promoterData, baseSvg) {
  const qrPath = `./qr-codes/${promoterData.qrFile}`;

  // Load QR code as base64
  let qrDataUri = '';
  try {
    const qrBuffer = readFileSync(qrPath);
    qrDataUri = `data:image/png;base64,${qrBuffer.toString('base64')}`;
  } catch (e) {
    console.warn(`  ⚠ QR code not found: ${qrPath}`);
    return;
  }

  let svg = baseSvg;

  // Add hue rotation for color variation (360° / 20 = 18° per flyer)
  const hueShift = (flyerNum - 1) * (360 / TOTAL_FLYERS);
  const hueFilterId = `hueRotate${flyerNum}`;

  // Insert hue rotation filter in SVG defs
  if (svg.includes('<defs>')) {
    svg = svg.replace('<defs>', `<defs>
  <filter id="${hueFilterId}">
    <feColorMatrix type="hueRotate" values="${hueShift}" />
  </filter>`);
  } else if (svg.includes('<svg')) {
    svg = svg.replace('<svg', `<svg><defs>
  <filter id="${hueFilterId}">
    <feColorMatrix type="hueRotate" values="${hueShift}" />
  </filter>
</defs>`);
  }

  // Apply hue rotation to the root SVG element
  svg = svg.replace(/<svg([^>]*)>/, `<svg$1 filter="url(#${hueFilterId})">`);

  // Replace promoter ID placeholder (handle various SVG formats)
  svg = svg.replace(/\{\{PROMOTER_ID\}\}/g, promoterId);
  svg = svg.replace(/>{{PROMOTER_ID}}</g, `>${promoterId}<`);
  svg = svg.replace(/(<text[^>]*>)(.*?){{PROMOTER_ID}}(.*?)(<\/text>)/gs,
    (match, open, before, after, close) => `${open}${before}${promoterId}${after}${close}`);

  // Split text elements (Affinity Designer can split {{PROMOTER_ID}} across multiple elements)
  // Pattern: <text>{{</text> <text>PROMOTER_ID</text> <text>}}</text>
  svg = svg.replace(
    /<text[^>]*>\{\{<\/text>\s*<text([^>]*)>PROMOTER_ID<\/text>\s*<text[^>]*>\}\}<\/text>/g,
    `<text$1>${promoterId}</text>`
  );

  // Replace QR placeholder with actual QR image + PID indicator
  if (svg.includes(`id="${QR_PLACEHOLDER_ID}"`)) {
    // Match <g> group with qr-placeholder ID (Affinity Designer format)
    svg = svg.replace(
      new RegExp(`<g\\s+id="${QR_PLACEHOLDER_ID}"[^>]*>.*?<\\/g>`, 's'),
      (match) => {
        // Extract transform matrix from the group
        // Format: matrix(scaleX,0,0,scaleY,translateX,translateY)
        const transformMatch = match.match(/transform="matrix\(([^)]+)\)"/);

        // Extract width/height from the <use> element inside
        const widthMatch = match.match(/width="([^"]+)"/);
        const heightMatch = match.match(/height="([^"]+)"/);

        let x = '0';
        let y = '0';
        let baseWidth = widthMatch ? parseFloat(widthMatch[1].replace('px', '')) : 400;
        let baseHeight = heightMatch ? parseFloat(heightMatch[1].replace('px', '')) : 400;
        let scaleX = 1;
        let scaleY = 1;

        // If transform exists, extract scale and translation values
        if (transformMatch) {
          const values = transformMatch[1].split(',').map(v => parseFloat(v));
          if (values.length === 6) {
            scaleX = values[0];  // scaleX
            scaleY = values[3];  // scaleY
            x = values[4];       // translateX
            y = values[5];       // translateY
          }
        }

        // Calculate actual rendered dimensions
        const width = baseWidth * scaleX;
        const height = baseHeight * scaleY;

        // First 4 characters of PID for unique identifier
        const pidShort = promoterData.promoterId.substring(0, 4);

        // Position text directly below QR code, centered
        const textX = parseFloat(x) + (width / 2);
        const textY = parseFloat(y) + height + 18; // 18px below QR code
        const fontSize = Math.max(10, width * 0.08); // 8% of QR width

        return `<image id="${QR_PLACEHOLDER_ID}-replaced" href="${qrDataUri}" x="${x}" y="${y}" width="${width}" height="${height}" />
        <text x="${textX}" y="${textY}" font-family="Arial, sans-serif" font-size="${fontSize}" font-weight="bold" fill="#000000" text-anchor="middle">${pidShort}</text>`;
      }
    );
  }

  // Save
  const filename = `promoter-flyer-${promoterId}.svg`;
  writeFileSync(`./promoter-flyers-svg/${filename}`, svg);
}
