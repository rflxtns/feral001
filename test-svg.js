#!/usr/bin/env bun
/**
 * Test if your SVG has the correct placeholders
 */

import { readFileSync, existsSync } from 'fs';

const BASE_SVG = './base-design.svg';

console.log('\n🔍 SVG PLACEHOLDER TEST\n');

if (!existsSync(BASE_SVG)) {
  console.error('❌ base-design.svg not found!');
  console.log('Export your design from Affinity as SVG first.\n');
  process.exit(1);
}

const svg = readFileSync(BASE_SVG, 'utf-8');

// Check for placeholders
const hasCode = svg.includes('{{CODE}}');
const hasPassNumber = svg.includes('{{PASS_NUMBER}}');
const hasQRPlaceholder = svg.includes('qr-placeholder');

console.log('Checking placeholders:\n');

if (hasCode) {
  console.log('✅ {{CODE}} found');
  // Show context
  const codeMatch = svg.match(/.{0,50}{{CODE}}.{0,50}/);
  if (codeMatch) {
    console.log(`   Context: "${codeMatch[0]}"\n`);
  }
} else {
  console.log('❌ {{CODE}} NOT found');
  console.log('   Add text "{{CODE}}" in your Affinity design\n');
}

if (hasPassNumber) {
  console.log('✅ {{PASS_NUMBER}} found');
  const passMatch = svg.match(/.{0,50}{{PASS_NUMBER}}.{0,50}/);
  if (passMatch) {
    console.log(`   Context: "${passMatch[0]}"\n`);
  }
} else {
  console.log('❌ {{PASS_NUMBER}} NOT found');
  console.log('   Add text "{{PASS_NUMBER}}" in your Affinity design\n');
}

if (hasQRPlaceholder) {
  console.log('✅ qr-placeholder found (ID for QR rectangle)');
} else {
  console.log('❌ qr-placeholder NOT found');
  console.log('   Rename your QR rectangle layer to "qr-placeholder"\n');
}

console.log('\n' + '─'.repeat(60) + '\n');

if (hasCode && hasPassNumber && hasQRPlaceholder) {
  console.log('✅ All placeholders found! Ready to generate.\n');
  console.log('Run: bun run generate-from-svg\n');
} else {
  console.log('⚠️  Some placeholders missing. Fix your design and export again.\n');

  console.log('Quick guide:');
  console.log('1. In Affinity, add these text elements:');
  console.log('   - Type "{{CODE}}" where you want the 4-digit code');
  console.log('   - Type "{{PASS_NUMBER}}" where you want pass number');
  console.log('2. For QR code:');
  console.log('   - Draw a rectangle where QR should go');
  console.log('   - In Layers panel, rename it to "qr-placeholder"');
  console.log('3. Export as SVG (keep text as text, not curves!)');
  console.log('4. Run this test again\n');
}
