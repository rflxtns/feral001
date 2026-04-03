#!/usr/bin/env bun
/**
 * Inspect your SVG file to understand its structure
 */

import { readFileSync, existsSync } from 'fs';

const svgPath = process.argv[2] || './base-design.svg';

console.log(`\n🔍 SVG INSPECTOR\n`);
console.log(`Inspecting: ${svgPath}\n`);

if (!existsSync(svgPath)) {
  console.error(`❌ File not found: ${svgPath}`);
  console.log('\nUsage: bun inspect-svg.js <path-to-svg>\n');
  process.exit(1);
}

const svg = readFileSync(svgPath, 'utf-8');

console.log('📊 FILE INFO:');
console.log(`  Size: ${(svg.length / 1024).toFixed(2)} KB`);
console.log(`  Lines: ${svg.split('\n').length}`);
console.log('');

// Check for placeholders
console.log('🔤 TEXT PLACEHOLDERS:');
const hasCode = svg.includes('{{CODE}}');
const hasPassNumber = svg.includes('{{PASS_NUMBER}}');
const hasPromoterId = svg.includes('{{PROMOTER_ID}}');

console.log(`  {{CODE}}: ${hasCode ? '✅ Found' : '❌ Not found'}`);
if (hasCode) {
  const matches = svg.match(/.{0,60}{{CODE}}.{0,60}/g);
  if (matches) {
    matches.forEach((m, i) => {
      console.log(`    [${i + 1}] ...${m}...`);
    });
  }
}

console.log(`  {{PASS_NUMBER}}: ${hasPassNumber ? '✅ Found' : '❌ Not found'}`);
if (hasPassNumber) {
  const matches = svg.match(/.{0,60}{{PASS_NUMBER}}.{0,60}/g);
  if (matches) {
    matches.forEach((m, i) => {
      console.log(`    [${i + 1}] ...${m}...`);
    });
  }
}

console.log(`  {{PROMOTER_ID}}: ${hasPromoterId ? '✅ Found' : '❌ Not found'}`);
if (hasPromoterId) {
  const matches = svg.match(/.{0,60}{{PROMOTER_ID}}.{0,60}/g);
  if (matches) {
    matches.forEach((m, i) => {
      console.log(`    [${i + 1}] ...${m}...`);
    });
  }
}

console.log('');

// Check for QR placeholder
console.log('🔲 QR PLACEHOLDER:');
const hasQRPlaceholder = svg.includes('qr-placeholder');
console.log(`  Contains "qr-placeholder": ${hasQRPlaceholder ? '✅ Yes' : '❌ No'}`);

if (hasQRPlaceholder) {
  // Find all instances
  const idPattern = /id="qr-placeholder"/g;
  const idMatches = svg.match(idPattern);
  console.log(`  Found ${idMatches ? idMatches.length : 0} elements with id="qr-placeholder"`);

  // Show context for each
  const contextPattern = /<(\w+)[^>]*id="qr-placeholder"[^>]*(?:\/?>|>[^<]*<\/\1>)/g;
  const elements = [...svg.matchAll(contextPattern)];

  elements.forEach((match, i) => {
    console.log(`\n  [Element ${i + 1}] ${match[1].toUpperCase()}`);
    console.log(`    Full tag: ${match[0].substring(0, 200)}${match[0].length > 200 ? '...' : ''}`);

    // Extract key attributes
    const element = match[0];
    const x = element.match(/x="([^"]+)"/)?.[1];
    const y = element.match(/y="([^"]+)"/)?.[1];
    const width = element.match(/width="([^"]+)"/)?.[1];
    const height = element.match(/height="([^"]+)"/)?.[1];

    if (x || y || width || height) {
      console.log(`    Position & Size:`);
      if (x) console.log(`      x="${x}"`);
      if (y) console.log(`      y="${y}"`);
      if (width) console.log(`      width="${width}"`);
      if (height) console.log(`      height="${height}"`);
    }
  });
}

console.log('');

// Check SVG structure
console.log('📐 SVG STRUCTURE:');
const svgTag = svg.match(/<svg[^>]*>/);
if (svgTag) {
  console.log(`  Root SVG tag: ${svgTag[0].substring(0, 100)}...`);

  const width = svgTag[0].match(/width="([^"]+)"/)?.[1];
  const height = svgTag[0].match(/height="([^"]+)"/)?.[1];
  const viewBox = svgTag[0].match(/viewBox="([^"]+)"/)?.[1];

  if (width) console.log(`  Width: ${width}`);
  if (height) console.log(`  Height: ${height}`);
  if (viewBox) console.log(`  ViewBox: ${viewBox}`);
}

// Check for common elements
const rectCount = (svg.match(/<rect/g) || []).length;
const textCount = (svg.match(/<text/g) || []).length;
const pathCount = (svg.match(/<path/g) || []).length;
const imageCount = (svg.match(/<image/g) || []).length;
const groupCount = (svg.match(/<g[\s>]/g) || []).length;

console.log(`\n  Elements:`);
console.log(`    <rect>: ${rectCount}`);
console.log(`    <text>: ${textCount}`);
console.log(`    <path>: ${pathCount}`);
console.log(`    <image>: ${imageCount}`);
console.log(`    <g>: ${groupCount}`);

console.log('');

// Check for all IDs
console.log('🏷️  ALL IDs IN FILE:');
const allIds = svg.match(/id="([^"]+)"/g);
if (allIds && allIds.length > 0) {
  console.log(`  Found ${allIds.length} id attributes:`);
  allIds.slice(0, 20).forEach(id => {
    console.log(`    ${id}`);
  });
  if (allIds.length > 20) {
    console.log(`    ... and ${allIds.length - 20} more`);
  }
} else {
  console.log(`  No id attributes found`);
}

console.log('\n' + '─'.repeat(60));

// Summary
console.log('\n✅ READY FOR GENERATION:');
let ready = true;

if (!hasCode && !hasPassNumber && !hasPromoterId) {
  console.log('  ❌ No text placeholders found');
  console.log('     Add {{CODE}} or {{PASS_NUMBER}} or {{PROMOTER_ID}} as text');
  ready = false;
}

if (!hasQRPlaceholder) {
  console.log('  ❌ No QR placeholder found');
  console.log('     Rename a rectangle layer to "qr-placeholder"');
  ready = false;
}

if (ready) {
  console.log('  ✅ SVG looks good! Ready to generate.');
  console.log('\n  Run: bun run generate-from-svg');
  console.log('   or: bun run generate-promoter-flyers');
} else {
  console.log('\n  Fix the issues above and export again from Affinity.');
}

console.log('');
