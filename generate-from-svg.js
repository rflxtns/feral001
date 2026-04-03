#!/usr/bin/env bun
/**
 * Generate 25 pass cards from your Affinity Designer SVG
 *
 * Workflow:
 * 1. Design in Affinity Designer
 * 2. Add text placeholders: "{{CODE}}" and "{{PASS_NUMBER}}"
 * 3. Export as SVG: base-design.svg
 * 4. Run this script
 * 5. Get 25 versions with unique codes, QR codes, and colors
 */

import { writeFileSync, mkdirSync, readFileSync, existsSync } from 'fs';

// Configuration
const BASE_SVG = './base-design.svg';
const QR_PLACEHOLDER_ID = 'qr-placeholder'; // ID you add to a rect in Affinity
const TOTAL_PASSES = 99;
const HUE_SHIFT_PER_PASS = 360 / 99; // ~3.636° per pass

// Create output directory
mkdirSync('./pass-cards-final-svg', { recursive: true });

console.log('\n🎨 PASS CARD GENERATOR FROM AFFINITY SVG 🎨\n');

// Check if base SVG exists
if (!existsSync(BASE_SVG)) {
  console.error(`❌ ERROR: ${BASE_SVG} not found!`);
  console.log('\n📋 Setup Instructions:');
  console.log('1. Design your pass card in Affinity Designer');
  console.log('2. Add text placeholders:');
  console.log('   - Use "{{CODE}}" where you want the unique code');
  console.log('   - Use "{{PASS_NUMBER}}" where you want pass number (1/25, 2/25, etc.)');
  console.log('3. Add a rectangle for QR code placeholder');
  console.log('   - Select it and set ID to "qr-placeholder" in Layers panel');
  console.log('4. Export as SVG: File → Export → SVG');
  console.log('   - Save as "base-design.svg"');
  console.log('5. Run this script again\n');
  process.exit(1);
}

console.log('✓ Found base SVG\n');

// Load passes database
let passesData = [];
try {
  passesData = JSON.parse(readFileSync('./passes.json', 'utf-8'));
  console.log('✓ Loaded passes database\n');
} catch (e) {
  console.error('❌ ERROR: passes.json not found!');
  console.log('\nRun: bun run generate\n');
  process.exit(1);
}

console.log(`Generating ${TOTAL_PASSES} pass cards...\n`);

// Read base SVG
const baseSvg = readFileSync(BASE_SVG, 'utf-8');

// Check if placeholders exist (handle split text elements from Affinity)
const hasCodePlaceholder = baseSvg.includes('{{') && baseSvg.includes('CODE');
const hasPassPlaceholder = baseSvg.includes('{{') && baseSvg.includes('NUMBER');

if (!hasCodePlaceholder) {
  console.warn('⚠️  WARNING: {{CODE}} placeholder not found in SVG!');
  console.log('   Make sure you have "{{CODE}}" as text in your design\n');
}
if (!hasPassPlaceholder) {
  console.warn('⚠️  WARNING: {{PASS_NUMBER}} placeholder not found in SVG!');
  console.log('   Make sure you have "{{PASS_NUMBER}}" as text in your design\n');
}

// Generate each pass
for (let i = 1; i <= TOTAL_PASSES; i++) {
  const passNumber = `${i}/${TOTAL_PASSES}`;
  const passData = passesData[i - 1];
  const displayCode = passData?.displayCode || 'XXXX';
  generatePass(i, passNumber, displayCode, baseSvg);
  console.log(`✓ Generated pass ${passNumber} - CODE: ${displayCode}`);
}

console.log(`\n✅ Generated ${TOTAL_PASSES} pass cards!`);
console.log(`📁 Saved to: ./pass-cards-final-svg/`);
console.log('\nConvert to PNG: bun run convert-svg-to-png');
console.log(`\nNote: Pass numbers are 1/${TOTAL_PASSES} through ${TOTAL_PASSES}/${TOTAL_PASSES}`);

/**
 * Generate trippy melty gradient for background
 */
function generateMeltyGradient(passNum) {
  const gradientId = `meltyGradient${passNum}`;

  // Generate random wavy gradient with childlike colors
  const angle = (passNum * 37) % 360; // Pseudo-random angle
  const numStops = 5 + (passNum % 4); // 5-8 color stops

  const vibrantColors = [
    '#FF6B9D', '#C44569', '#F8B500', '#FFE66D',
    '#4ECDC4', '#44A08D', '#A8E6CF', '#95E1D3',
    '#FF6F61', '#6B5B95', '#88B04B', '#F7CAC9',
    '#92A8D1', '#955251', '#B565A7', '#009B77',
    '#DD4124', '#D65076', '#45B8AC', '#EFC050'
  ];

  let stops = '';
  for (let i = 0; i < numStops; i++) {
    const offset = (i / (numStops - 1)) * 100;
    const colorIndex = (passNum * 7 + i * 3) % vibrantColors.length;
    const color = vibrantColors[colorIndex];
    const opacity = 0.4 + (Math.sin(passNum + i) * 0.3 + 0.3); // 0.4-1.0
    stops += `    <stop offset="${offset}%" stop-color="${color}" stop-opacity="${opacity}" />\n`;
  }

  return `
  <defs>
    <linearGradient id="${gradientId}" x1="0%" y1="0%" x2="100%" y2="100%" gradientTransform="rotate(${angle})">
${stops}    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#${gradientId})" />`;
}

/**
 * Generate a single pass card
 */
function generatePass(passNum, passNumber, displayCode, baseSvg) {
  const hueRotation = (passNum - 1) * HUE_SHIFT_PER_PASS;

  // Load QR code as base64
  let qrDataUri = '';
  try {
    const qrBuffer = readFileSync(`./qr-codes/pass-${passNum}-of-${TOTAL_PASSES}.png`);
    qrDataUri = `data:image/png;base64,${qrBuffer.toString('base64')}`;
  } catch (e) {
    console.warn(`  ⚠ QR code not found for pass ${passNum}`);
    return;
  }

  let svg = baseSvg;

  // Use the unique 4-digit display code (already uppercase)
  const shortCode = displayCode;

  // Replace text placeholders (handle various SVG text formats)
  // Direct text content
  svg = svg.replace(/\{\{CODE\}\}/g, shortCode);
  svg = svg.replace(/\{\{PASS_NUMBER\}\}/g, passNumber);

  // Text within tspan elements (Affinity Designer format)
  svg = svg.replace(/>{{CODE}}</g, `>${shortCode}<`);
  svg = svg.replace(/>{{PASS_NUMBER}}</g, `>${passNumber}<`);

  // Entire text elements containing placeholders
  svg = svg.replace(/(<text[^>]*>)(.*?){{CODE}}(.*?)(<\/text>)/gs,
    (match, open, before, after, close) => `${open}${before}${shortCode}${after}${close}`);
  svg = svg.replace(/(<text[^>]*>)(.*?){{PASS_NUMBER}}(.*?)(<\/text>)/gs,
    (match, open, before, after, close) => `${open}${before}${passNumber}${after}${close}`);

  // Split text elements (Affinity Designer can split {{CODE}} across multiple elements)
  // Pattern for CODE: <text>{{</text> <text>CODE</text> <text>}}</text>
  svg = svg.replace(
    /<text[^>]*>\{\{<\/text>\s*<text([^>]*)>CODE<\/text>\s*<text[^>]*>\}\}<\/text>/g,
    `<text$1>${shortCode}</text>`
  );

  // Pattern for PASS_NUMBER: <text>{{</text> <text>pass</text> <text>_</text> <text>NUMBER</text> <text>}}</text>
  svg = svg.replace(
    /<text[^>]*>\{\{<\/text>\s*<text[^>]*>pass<\/text>\s*<text[^>]*>_<\/text>\s*<text([^>]*)>NUMBER<\/text>\s*<text[^>]*>\}\}<\/text>/g,
    `<text$1>${passNumber}</text>`
  );

  // Add trippy melty gradient background
  const meltyGradient = generateMeltyGradient(passNum);

  // Insert gradient after the opening svg tag
  svg = svg.replace(/(<svg[^>]*>)(\s*)(<g|<defs|<rect|<text|<image|<path)/, `$1$2${meltyGradient}$2$3`);

  // Add hue rotation filter if not exists
  if (!svg.includes(`id="hueRotate${passNum}"`)) {
    const filterDef = `
  <filter id="hueRotate${passNum}">
    <feColorMatrix type="hueRotate" values="${hueRotation}" />
  </filter>`;

    if (svg.includes('</defs>')) {
      svg = svg.replace('</defs>', `${filterDef}\n  </defs>`);
    } else if (svg.includes('<svg')) {
      svg = svg.replace(/<svg([^>]*)>/, `<svg$1>\n  <defs>${filterDef}\n  </defs>\n`);
    }
  }

  // Apply hue rotation to root
  svg = svg.replace(/<svg([^>]*)>/, `<svg$1 filter="url(#hueRotate${passNum})">`);

  // Replace QR placeholder with actual QR image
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

        return `<image id="${QR_PLACEHOLDER_ID}-replaced" href="${qrDataUri}" x="${x}" y="${y}" width="${width}" height="${height}" />`;
      }
    );
  }

  // Save
  writeFileSync(`./pass-cards-final-svg/pass-${passNum}-of-${TOTAL_PASSES}.svg`, svg);
}
