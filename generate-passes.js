#!/usr/bin/env bun
/**
 * Generate 25 guest list pass cards with QR codes
 * MS Paint 90s aesthetic with Dliyut font
 */

import { createCanvas, loadImage, registerFont } from 'canvas';
import { writeFileSync, existsSync, mkdirSync } from 'fs';

// Configuration
const PASS_SIZE = 1080; // Square 1080x1080px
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
mkdirSync('./pass-cards', { recursive: true });

console.log('\n🎨 TAKING MIME PASS CARD GENERATOR 🎨\n');
console.log('Generating 25 MS Paint-style guest list passes...\n');

// Register Dliyut font if available
try {
  if (existsSync('./fonts/Dliyut.ttf')) {
    registerFont('./fonts/Dliyut.ttf', { family: 'Dliyut' });
    console.log('✓ Dliyut font loaded\n');
  } else {
    console.log('⚠ Dliyut.ttf not found in ./fonts/ - using fallback fonts\n');
    console.log('Download Dliyut font and place in ./fonts/Dliyut.ttf for best results\n');
  }
} catch (e) {
  console.log('⚠ Using fallback fonts (Comic Sans MS, Arial Black)\n');
}

// Generate each pass
for (let i = 1; i <= TOTAL_PASSES; i++) {
  const passNumber = `${i}/25`;
  await generatePass(i, passNumber);
  console.log(`✓ Generated pass ${passNumber}`);
}

console.log(`\n✅ Generated ${TOTAL_PASSES} pass cards!`);
console.log(`📁 Saved to: ./pass-cards/`);
console.log('\nNext: Print these and distribute to VIPs!');

/**
 * Generate a single pass card
 */
async function generatePass(passNum, passNumber) {
  const canvas = createCanvas(PASS_SIZE, PASS_SIZE);
  const ctx = canvas.getContext('2d');

  // Random background gradient (terrible MS Paint style)
  const gradients = [
    [COLORS.cyan, COLORS.magenta],
    [COLORS.magenta, COLORS.yellow],
    [COLORS.yellow, COLORS.lime],
    [COLORS.lime, COLORS.cyan],
    [COLORS.red, COLORS.blue],
  ];

  const [color1, color2] = gradients[passNum % gradients.length];
  const gradient = ctx.createLinearGradient(0, 0, PASS_SIZE, PASS_SIZE);
  gradient.addColorStop(0, color1);
  gradient.addColorStop(1, color2);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, PASS_SIZE, PASS_SIZE);

  // Add spray paint texture effect (random dots)
  ctx.globalAlpha = 0.1;
  for (let j = 0; j < 500; j++) {
    ctx.fillStyle = Math.random() > 0.5 ? COLORS.white : COLORS.black;
    ctx.fillRect(
      Math.random() * PASS_SIZE,
      Math.random() * PASS_SIZE,
      Math.random() * 3,
      Math.random() * 3
    );
  }
  ctx.globalAlpha = 1.0;

  // Title: "TAKING MIME" with terrible drop shadow
  ctx.font = 'bold 120px Dliyut, "Comic Sans MS", "Arial Black", sans-serif';
  ctx.textAlign = 'center';

  // Drop shadow (MS Paint style - just offset copy)
  ctx.fillStyle = COLORS.black;
  ctx.fillText('TAKING MIME', PASS_SIZE / 2 + 5, 150 + 5);

  // Main text with outline
  ctx.strokeStyle = COLORS.black;
  ctx.lineWidth = 8;
  ctx.strokeText('TAKING MIME', PASS_SIZE / 2, 150);
  ctx.fillStyle = COLORS.yellow;
  ctx.fillText('TAKING MIME', PASS_SIZE / 2, 150);

  // Subtitle: "RFLXTNS"
  ctx.font = 'bold 60px Dliyut, "Comic Sans MS", "Arial Black", sans-serif';
  ctx.fillStyle = COLORS.black;
  ctx.fillText('RFLXTNS', PASS_SIZE / 2 + 3, 220 + 3);
  ctx.strokeStyle = COLORS.white;
  ctx.lineWidth = 4;
  ctx.strokeText('RFLXTNS', PASS_SIZE / 2, 220);
  ctx.fillStyle = COLORS.magenta;
  ctx.fillText('RFLXTNS', PASS_SIZE / 2, 220);

  // Crude box for QR code (MS Paint rectangle tool)
  const qrBoxSize = 400;
  const qrX = (PASS_SIZE - qrBoxSize) / 2;
  const qrY = 280;

  // Box with ugly border
  ctx.strokeStyle = COLORS.black;
  ctx.lineWidth = 6;
  ctx.strokeRect(qrX - 10, qrY - 10, qrBoxSize + 20, qrBoxSize + 20);
  ctx.fillStyle = COLORS.white;
  ctx.fillRect(qrX - 8, qrY - 8, qrBoxSize + 16, qrBoxSize + 16);

  // Load and place QR code
  try {
    const qrImage = await loadImage(`./qr-codes/pass-${passNum}-of-25.png`);
    ctx.drawImage(qrImage, qrX, qrY, qrBoxSize, qrBoxSize);
  } catch (e) {
    // If QR doesn't exist, draw placeholder
    ctx.fillStyle = COLORS.gray;
    ctx.fillRect(qrX, qrY, qrBoxSize, qrBoxSize);
    ctx.fillStyle = COLORS.black;
    ctx.font = 'bold 40px Arial';
    ctx.fillText('[QR CODE]', PASS_SIZE / 2, qrY + qrBoxSize / 2);
  }

  // Pass number (huge and wonky)
  ctx.font = 'bold 140px Dliyut, "Arial Black", sans-serif';
  ctx.fillStyle = COLORS.black;
  ctx.fillText(passNumber, PASS_SIZE / 2 + 4, 740 + 4);
  ctx.strokeStyle = COLORS.yellow;
  ctx.lineWidth = 8;
  ctx.strokeText(passNumber, PASS_SIZE / 2, 740);
  ctx.fillStyle = COLORS.lime;
  ctx.fillText(passNumber, PASS_SIZE / 2, 740);

  // Bottom text (crude small text)
  ctx.font = 'bold 24px "Comic Sans MS", sans-serif';
  ctx.fillStyle = COLORS.black;
  ctx.textAlign = 'center';

  const bottomTexts = [
    'AI GENERATED IMAGE',
    'REDEEMABLE AS COLLECTIBLE',
    '24 HOUR WINDOW',
    'DONATIONS WELCOME',
  ];

  let yPos = 820;
  bottomTexts.forEach(text => {
    // Ugly yellow background box
    const textWidth = ctx.measureText(text).width;
    ctx.fillStyle = COLORS.yellow;
    ctx.fillRect(PASS_SIZE / 2 - textWidth / 2 - 10, yPos - 20, textWidth + 20, 30);
    ctx.strokeStyle = COLORS.black;
    ctx.lineWidth = 2;
    ctx.strokeRect(PASS_SIZE / 2 - textWidth / 2 - 10, yPos - 20, textWidth + 20, 30);

    ctx.fillStyle = COLORS.black;
    ctx.fillText(text, PASS_SIZE / 2, yPos);
    yPos += 35;
  });

  // Add crude stars (MS Paint spray paint style)
  const starPositions = [
    [100, 100], [PASS_SIZE - 100, 100],
    [100, PASS_SIZE - 100], [PASS_SIZE - 100, PASS_SIZE - 100],
  ];

  starPositions.forEach(([x, y]) => {
    ctx.fillStyle = COLORS.yellow;
    ctx.font = 'bold 60px Arial';
    ctx.fillText('★', x, y);
  });

  // Save to file
  const buffer = canvas.toBuffer('image/png');
  writeFileSync(`./pass-cards/pass-${passNum}-of-25.png`, buffer);
}
