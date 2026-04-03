#!/usr/bin/env bun
/**
 * Generate 25 guest list pass cards as SVG
 * MS Paint 90s aesthetic with black cats, 13s, clocks, and keys
 * Embed QR codes as base64 data URIs
 */

import { writeFileSync, mkdirSync, readFileSync } from 'fs';

// Configuration
const PASS_WIDTH = 1200; // OpenGraph / mobile friendly
const PASS_HEIGHT = 630;
const TOTAL_PASSES = 25;

// MS Paint 90s color palette
const COLORS = {
  cyan: '#00FFFF',
  magenta: '#FF00FF',
  yellow: '#FFFF00',
  lime: '#00FF00',
  red: '#FF0000',
  blue: '#0000FF',
  black: '#000000',
  white: '#FFFFFF',
  gray: '#C0C0C0',
  darkGray: '#808080',
};

// Create output directory
mkdirSync('./pass-cards-svg', { recursive: true });

console.log('\n🎨 TAKING MIME PASS CARD SVG GENERATOR 🎨\n');
console.log('Generating 25 MS Paint-style guest list passes as SVG...\n');

// Generate each pass
for (let i = 1; i <= TOTAL_PASSES; i++) {
  const passNumber = `${i}/25`;
  generatePass(i, passNumber);
  console.log(`✓ Generated pass ${passNumber}`);
}

console.log(`\n✅ Generated ${TOTAL_PASSES} pass cards as SVG!`);
console.log(`📁 Saved to: ./pass-cards-svg/`);
console.log('\nNext: Open in browser or convert to PNG with Inkscape/ImageMagick!');

/**
 * Generate a single pass card as SVG
 */
function generatePass(passNum, passNumber) {
  // Random gradient colors
  const gradients = [
    [COLORS.cyan, COLORS.magenta],
    [COLORS.magenta, COLORS.yellow],
    [COLORS.yellow, COLORS.lime],
    [COLORS.lime, COLORS.cyan],
    [COLORS.red, COLORS.blue],
  ];

  const [color1, color2] = gradients[passNum % gradients.length];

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
    <!-- Terrible MS Paint gradient -->
    <linearGradient id="bgGrad${passNum}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${color1};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${color2};stop-opacity:1" />
    </linearGradient>

    <!-- Filter for spray paint texture -->
    <filter id="noise${passNum}">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" />
      <feColorMatrix type="saturate" values="0" />
      <feBlend mode="overlay" in="SourceGraphic" />
    </filter>

    <!-- Load Dliyut font -->
    <style>
      @font-face {
        font-family: 'Dliyut';
        src: url('../fonts/Dliyut.ttf') format('truetype');
      }
    </style>
  </defs>

  <!-- Background gradient -->
  <rect width="${PASS_WIDTH}" height="${PASS_HEIGHT}" fill="url(#bgGrad${passNum})" />

  <!-- Spray paint texture overlay -->
  <rect width="${PASS_WIDTH}" height="${PASS_HEIGHT}" fill="white" opacity="0.05" filter="url(#noise${passNum})" />

  <!-- LEFT SIDE: QR Code -->
  <!-- QR Code box with crude border -->
  <rect x="60" y="125" width="370" height="370" fill="${COLORS.black}" />
  <rect x="62" y="127" width="366" height="366" fill="${COLORS.white}" />

  <!-- QR Code image -->
  ${qrDataUri ? `<image href="${qrDataUri}" x="70" y="135" width="350" height="350" />` :
    `<text x="245" y="310" font-size="32" font-weight="bold" text-anchor="middle">[QR CODE]</text>`}

  <!-- Pass number below QR -->
  <text x="248" y="560"
        font-family="'Dliyut', 'Arial Black', sans-serif"
        font-size="80" font-weight="bold"
        text-anchor="middle"
        fill="${COLORS.black}">
    ${passNumber}
  </text>
  <text x="245" y="557"
        font-family="'Dliyut', 'Arial Black', sans-serif"
        font-size="80" font-weight="bold"
        text-anchor="middle"
        stroke="${COLORS.yellow}" stroke-width="6"
        fill="${COLORS.lime}">
    ${passNumber}
  </text>

  <!-- RIGHT SIDE: Title and info -->
  <!-- TITLE: "TAKING MIME" with drop shadow -->
  <text x="748" y="130"
        font-family="'Dliyut', 'Comic Sans MS', cursive"
        font-size="90" font-weight="bold"
        text-anchor="middle"
        fill="${COLORS.black}">
    TAKING MIME
  </text>
  <text x="745" y="127"
        font-family="'Dliyut', 'Comic Sans MS', cursive"
        font-size="90" font-weight="bold"
        text-anchor="middle"
        stroke="${COLORS.black}" stroke-width="6"
        fill="${COLORS.yellow}">
    TAKING MIME
  </text>

  <!-- SUBTITLE: "RFLXTNS" -->
  <text x="748" y="193"
        font-family="'Dliyut', 'Comic Sans MS', cursive"
        font-size="48" font-weight="bold"
        text-anchor="middle"
        fill="${COLORS.black}">
    RFLXTNS
  </text>
  <text x="745" y="190"
        font-family="'Dliyut', 'Comic Sans MS', cursive"
        font-size="48" font-weight="bold"
        text-anchor="middle"
        stroke="${COLORS.white}" stroke-width="3"
        fill="${COLORS.magenta}">
    RFLXTNS
  </text>

  <!-- Info text boxes (right side, stacked) -->
  ${generateBottomTextHorizontal(745, 280, 'AI GENERATED IMAGE')}
  ${generateBottomTextHorizontal(745, 335, 'REDEEMABLE AS COLLECTIBLE')}
  ${generateBottomTextHorizontal(745, 390, '24 HOUR WINDOW')}
  ${generateBottomTextHorizontal(745, 445, 'DONATIONS WELCOME')}

  <!-- Black cat silhouette (top left, safe from QR and title) -->
  <g transform="translate(120, 60)">
    <!-- Body -->
    <ellipse cx="0" cy="10" rx="25" ry="30" fill="${COLORS.black}"/>
    <!-- Head -->
    <circle cx="0" cy="-18" r="20" fill="${COLORS.black}"/>
    <!-- Ears -->
    <polygon points="-12,-34 -16,-45 -8,-36" fill="${COLORS.black}"/>
    <polygon points="12,-34 16,-45 8,-36" fill="${COLORS.black}"/>
    <!-- Eyes (green glow) -->
    <ellipse cx="-7" cy="-20" rx="4" ry="5" fill="${COLORS.lime}"/>
    <ellipse cx="7" cy="-20" rx="4" ry="5" fill="${COLORS.lime}"/>
    <!-- Pupils -->
    <ellipse cx="-7" cy="-20" rx="1.5" ry="4" fill="${COLORS.black}"/>
    <ellipse cx="7" cy="-20" rx="1.5" ry="4" fill="${COLORS.black}"/>
    <!-- Tail (curved) -->
    <path d="M 18,25 Q 35,12 42,-10" stroke="${COLORS.black}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <!-- Whiskers -->
    <line x1="-20" y1="-14" x2="-34" y2="-18" stroke="${COLORS.white}" stroke-width="1.5"/>
    <line x1="-20" y1="-10" x2="-34" y2="-10" stroke="${COLORS.white}" stroke-width="1.5"/>
    <line x1="20" y1="-14" x2="34" y2="-18" stroke="${COLORS.white}" stroke-width="1.5"/>
    <line x1="20" y1="-10" x2="34" y2="-10" stroke="${COLORS.white}" stroke-width="1.5"/>
  </g>

  <!-- Melting clock Dali-style (far right, vertically centered) -->
  <g transform="translate(1080, 240)">
    <!-- Melting drip -->
    <ellipse cx="0" cy="28" rx="42" ry="18" fill="${COLORS.yellow}" stroke="${COLORS.black}" stroke-width="2.5"/>
    <!-- Clock face -->
    <circle cx="0" cy="0" r="35" fill="${COLORS.yellow}" stroke="${COLORS.black}" stroke-width="2.5"/>
    <!-- Inner circle -->
    <circle cx="0" cy="0" r="2.5" fill="${COLORS.black}"/>
    <!-- Hour markers -->
    <circle cx="0" cy="-26" r="2" fill="${COLORS.black}"/>
    <circle cx="26" cy="0" r="2" fill="${COLORS.black}"/>
    <circle cx="0" cy="26" r="2" fill="${COLORS.black}"/>
    <circle cx="-26" cy="0" r="2" fill="${COLORS.black}"/>
    <!-- 13 at top instead of 12 -->
    <text x="0" y="-12" font-family="'Dliyut', 'Arial Black', sans-serif" font-size="16" font-weight="bold" text-anchor="middle" fill="${COLORS.red}">13</text>
    <!-- Clock hands pointing at 13 -->
    <line x1="0" y1="0" x2="0" y2="-22" stroke="${COLORS.black}" stroke-width="3" stroke-linecap="round"/>
    <line x1="0" y1="0" x2="0" y2="-16" stroke="${COLORS.black}" stroke-width="2" stroke-linecap="round"/>
  </g>

  <!-- Vintage key (far right bottom, clear of text) -->
  <g transform="translate(550, 580) rotate(-12)">
    <!-- Key shaft -->
    <rect x="-32" y="-3" width="50" height="6" fill="${COLORS.gray}" stroke="${COLORS.black}" stroke-width="2" rx="1.5"/>
    <!-- Key teeth -->
    <rect x="18" y="3" width="3.5" height="6" fill="${COLORS.gray}" stroke="${COLORS.black}" stroke-width="1"/>
    <rect x="24" y="3" width="3.5" height="9" fill="${COLORS.gray}" stroke="${COLORS.black}" stroke-width="1"/>
    <rect x="30" y="3" width="3.5" height="4.5" fill="${COLORS.gray}" stroke="${COLORS.black}" stroke-width="1"/>
    <!-- Key head (ornate circle) -->
    <circle cx="-32" cy="0" r="12" fill="${COLORS.gray}" stroke="${COLORS.black}" stroke-width="2"/>
    <circle cx="-32" cy="0" r="6.5" fill="none" stroke="${COLORS.black}" stroke-width="1.5"/>
    <circle cx="-32" cy="0" r="3" fill="${COLORS.black}"/>
  </g>

  <!-- Second key (middle bottom, between QR and right content) -->
  <g transform="translate(380, 580) rotate(18)">
    <!-- Key shaft -->
    <rect x="-28" y="-2.5" width="42" height="5" fill="${COLORS.darkGray}" stroke="${COLORS.black}" stroke-width="1.5" rx="1"/>
    <!-- Key teeth -->
    <rect x="14" y="2.5" width="3" height="7" fill="${COLORS.darkGray}" stroke="${COLORS.black}" stroke-width="1"/>
    <rect x="19" y="2.5" width="3" height="5" fill="${COLORS.darkGray}" stroke="${COLORS.black}" stroke-width="1"/>
    <rect x="24" y="2.5" width="3" height="10" fill="${COLORS.darkGray}" stroke="${COLORS.black}" stroke-width="1"/>
    <!-- Key head (simple circle) -->
    <circle cx="-28" cy="0" r="9" fill="${COLORS.darkGray}" stroke="${COLORS.black}" stroke-width="1.5"/>
    <circle cx="-28" cy="0" r="3.5" fill="${COLORS.black}"/>
  </g>

  <!-- Number 13 (left side, between cat and QR) -->
  <text x="340" y="75" font-family="'Dliyut', 'Arial Black', sans-serif" font-size="42" font-weight="bold"
        fill="${COLORS.red}" stroke="${COLORS.black}" stroke-width="2.5" transform="rotate(-8 340 75)">
    13
  </text>

  <!-- Number 13 (right side, near clock) -->
  <text x="960" y="230" font-family="'Dliyut', 'Arial Black', sans-serif" font-size="46" font-weight="bold"
        fill="${COLORS.magenta}" stroke="${COLORS.black}" stroke-width="2.5" opacity="0.65" transform="rotate(12 960 230)">
    13
  </text>

  <!-- Friday the 13th reference (top right corner) -->
  <text x="1000" y="65" font-family="'Dliyut', 'Arial Black', sans-serif" font-size="22" font-weight="bold"
        fill="${COLORS.cyan}" stroke="${COLORS.black}" stroke-width="2" transform="rotate(3 1000 65)">
    FRI 13TH
  </text>

  <!-- Stars (corners, clear of all content) -->
  <text x="30" y="42" font-size="36" fill="${COLORS.yellow}" stroke="${COLORS.black}" stroke-width="2">★</text>
  <text x="1150" y="42" font-size="36" fill="${COLORS.yellow}" stroke="${COLORS.black}" stroke-width="2">★</text>
  <text x="30" y="608" font-size="36" fill="${COLORS.yellow}" stroke="${COLORS.black}" stroke-width="2">★</text>
  <text x="1150" y="608" font-size="36" fill="${COLORS.yellow}" stroke="${COLORS.black}" stroke-width="2">★</text>
</svg>`;

  // Save SVG file
  writeFileSync(`./pass-cards-svg/pass-${passNum}-of-25.svg`, svg);
}

/**
 * Generate text box for horizontal layout
 */
function generateBottomTextHorizontal(x, y, text) {
  const textWidth = text.length * 11; // Approximate width

  return `
  <rect x="${x - textWidth / 2 - 12}" y="${y - 20}" width="${textWidth + 24}" height="32"
        fill="${COLORS.yellow}" stroke="${COLORS.black}" stroke-width="2" />
  <text x="${x}" y="${y + 3}"
        font-family="'Comic Sans MS', cursive"
        font-size="20" font-weight="bold"
        text-anchor="middle"
        fill="${COLORS.black}">
    ${text}
  </text>`;
}
