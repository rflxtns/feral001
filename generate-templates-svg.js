#!/usr/bin/env bun
/**
 * Generate 25 clean pass templates with QR codes
 * Just gradient backgrounds with hue rotation + QR code
 * You design the rest in Figma/Photoshop/etc
 */

import { writeFileSync, mkdirSync, readFileSync } from 'fs';

// Configuration
const PASS_WIDTH = 1200;
const PASS_HEIGHT = 630;
const TOTAL_PASSES = 25;

// Base colors for hue rotation
const BASE_HUE = 180; // Start with cyan
const HUE_SHIFT_PER_PASS = 14.4; // 360° / 25 passes = 14.4° per pass

// Create output directory
mkdirSync('./pass-templates-svg', { recursive: true });

console.log('\n🎨 TAKING MIME TEMPLATE GENERATOR 🎨\n');
console.log('Generating 25 clean templates with hue-rotated gradients + QR codes...\n');

// Generate each template
for (let i = 1; i <= TOTAL_PASSES; i++) {
  const passNumber = `${i}/25`;
  generateTemplate(i, passNumber);
  console.log(`✓ Generated template ${passNumber}`);
}

console.log(`\n✅ Generated ${TOTAL_PASSES} templates!`);
console.log(`📁 Saved to: ./pass-templates-svg/`);
console.log('\nNext: Import into Figma/Photoshop and add your design elements!');

/**
 * Generate a single template
 */
function generateTemplate(passNum, passNumber) {
  // Calculate hue rotation for this pass
  const hueRotation = (passNum - 1) * HUE_SHIFT_PER_PASS;

  // Load QR code as base64
  let qrDataUri = '';
  try {
    const qrBuffer = readFileSync(`./qr-codes/pass-${passNum}-of-25.png`);
    qrDataUri = `data:image/png;base64,${qrBuffer.toString('base64')}`;
  } catch (e) {
    console.warn(`  ⚠ QR code not found for pass ${passNum}`);
  }

  // Build SVG
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${PASS_WIDTH}" height="${PASS_HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Gradient with hue rotation ${hueRotation.toFixed(1)}° -->
    <linearGradient id="grad${passNum}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:hsl(${BASE_HUE + hueRotation}, 100%, 50%);stop-opacity:1" />
      <stop offset="100%" style="stop-color:hsl(${BASE_HUE + hueRotation + 60}, 100%, 40%);stop-opacity:1" />
    </linearGradient>

    <!-- Noise texture filter -->
    <filter id="noise${passNum}">
      <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" />
      <feColorMatrix type="saturate" values="0" />
      <feBlend mode="overlay" in="SourceGraphic" in2="SourceGraphic" />
    </filter>
  </defs>

  <!-- Background gradient -->
  <rect width="${PASS_WIDTH}" height="${PASS_HEIGHT}" fill="url(#grad${passNum})" />

  <!-- Texture overlay (subtle) -->
  <rect width="${PASS_WIDTH}" height="${PASS_HEIGHT}" fill="white" opacity="0.03" filter="url(#noise${passNum})" />

  <!-- QR Code (centered on left side) -->
  <!-- You can move this wherever you want in your design -->
  ${qrDataUri ? `
  <!-- QR Code box with border -->
  <rect x="60" y="140" width="360" height="360" fill="#000000" rx="4" />
  <rect x="65" y="145" width="350" height="350" fill="#FFFFFF" rx="2" />

  <!-- QR Code image -->
  <image href="${qrDataUri}" x="72" y="152" width="336" height="336" />
  ` : `
  <!-- QR code placeholder -->
  <rect x="60" y="140" width="360" height="360" fill="#CCCCCC" rx="4" />
  <text x="240" y="330" font-family="Arial" font-size="24" text-anchor="middle" fill="#666666">[QR ${passNumber}]</text>
  `}

  <!-- Pass number reference (small, bottom left corner) -->
  <!-- Remove this if you don't need it -->
  <text x="20" y="610" font-family="Arial" font-size="16" fill="rgba(0,0,0,0.3)">${passNumber}</text>

  <!-- Design notes (will be hidden in final) -->
  <!--
  DESIGN ZONES:
  - Left side (0-480): QR code area
  - Right side (480-1200): Your title, text, graphics
  - Keep important content inside "safe zone" (40px margins)

  COLOR INFO:
  - Gradient hue: ${(BASE_HUE + hueRotation).toFixed(1)}° to ${(BASE_HUE + hueRotation + 60).toFixed(1)}°
  - Each pass has different color via hue rotation

  YOUR ELEMENTS TO ADD:
  - Title: "TAKING MIME"
  - Subtitle: "RFLXTNS"
  - Pass number: "${passNumber}"
  - Black cat silhouette
  - Melting clock with 13
  - Keys (2-3)
  - Number 13s scattered
  - "FRI 13TH" text
  - Stars
  - Info text boxes
  -->
</svg>`;

  // Save template
  writeFileSync(`./pass-templates-svg/template-${passNum}-of-25.svg`, svg);
}
