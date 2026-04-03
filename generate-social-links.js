#!/usr/bin/env bun
/**
 * Generate trackable social media links for Taking Mime event
 * 
 * Creates unique URLs for different platforms/influencers to track
 * where traffic comes from (Instagram, Twitter, TikTok, etc.)
 */

import { nanoid } from 'nanoid';
import { writeFileSync } from 'fs';

const BASE_URL = 'https://rflxtns.github.io/taking-mime003';

// Social media platforms/channels to generate links for
const socialChannels = [
  { name: 'Instagram Story', platform: 'instagram', type: 'story' },
  { name: 'Instagram Feed', platform: 'instagram', type: 'feed' },
  { name: 'Instagram Bio Link', platform: 'instagram', type: 'bio' },
  { name: 'Twitter/X', platform: 'twitter', type: 'post' },
  { name: 'TikTok Bio', platform: 'tiktok', type: 'bio' },
  { name: 'TikTok Video', platform: 'tiktok', type: 'video' },
  { name: 'Facebook Post', platform: 'facebook', type: 'post' },
  { name: 'Discord', platform: 'discord', type: 'message' },
  { name: 'WhatsApp', platform: 'whatsapp', type: 'message' },
  { name: 'Email Newsletter', platform: 'email', type: 'newsletter' },
  { name: 'Reddit', platform: 'reddit', type: 'post' },
  { name: 'Website/Blog', platform: 'website', type: 'link' },
];

console.log('\n🔗 SOCIAL MEDIA LINK GENERATOR 🔗\n');
console.log(`Generating trackable links for ${socialChannels.length} channels...\n`);

const links = [];

for (const channel of socialChannels) {
  const pid = nanoid(8); // Unique 8-character PID for tracking
  const url = `${BASE_URL}?pid=${pid}`;
  
  links.push({
    name: channel.name,
    platform: channel.platform,
    type: channel.type,
    pid: pid,
    url: url,
    shortUrl: url.replace('https://', ''), // For display
  });

  console.log(`✓ ${channel.name}`);
  console.log(`  PID: ${pid}`);
  console.log(`  URL: ${url}\n`);
}

// Save to JSON
writeFileSync('./social-links.json', JSON.stringify(links, null, 2));

// Generate markdown file with copy-paste links
let markdown = `# Social Media Links\n\n`;
markdown += `Generated: ${new Date().toISOString()}\n\n`;
markdown += `## Quick Copy Links\n\n`;

for (const link of links) {
  markdown += `### ${link.name}\n`;
  markdown += `**PID:** \`${link.pid}\`\n\n`;
  markdown += `**Full URL:**\n`;
  markdown += `\`\`\`\n${link.url}\n\`\`\`\n\n`;
  markdown += `**Copy this:**\n`;
  markdown += `${link.url}\n\n`;
  markdown += `---\n\n`;
}

markdown += `## Tracking\n\n`;
markdown += `In Airtable, you'll see these PIDs:\n\n`;
markdown += `| Platform | Type | PID |\n`;
markdown += `|----------|------|-----|\n`;
for (const link of links) {
  markdown += `| ${link.platform} | ${link.type} | ${link.pid} |\n`;
}

markdown += `\n## Usage Tips\n\n`;
markdown += `**Instagram Story:**\n`;
markdown += `- Add link sticker with the Instagram Story URL\n`;
markdown += `- Track swipe-ups\n\n`;

markdown += `**Instagram Bio:**\n`;
markdown += `- Use link-in-bio tools (Linktree, etc.) or direct link\n`;
markdown += `- Long-term tracking\n\n`;

markdown += `**Twitter/TikTok:**\n`;
markdown += `- Post the link directly\n`;
markdown += `- Use URL shortener if needed (bit.ly, etc.)\n\n`;

markdown += `**WhatsApp/Discord:**\n`;
markdown += `- Share directly in groups/DMs\n`;
markdown += `- Track community channels\n\n`;

writeFileSync('./SOCIAL-MEDIA-LINKS.md', markdown);

console.log(`✅ Generated ${links.length} social media links!`);
console.log(`\n📁 Files created:`);
console.log(`   ./social-links.json (Database)`);
console.log(`   ./SOCIAL-MEDIA-LINKS.md (Copy-paste guide)`);
console.log(`\n📋 Next steps:`);
console.log(`1. Update BASE_URL in this file with your GitHub Pages URL`);
console.log(`2. Run: bun generate-social-links.js`);
console.log(`3. Open SOCIAL-MEDIA-LINKS.md and copy links for each platform`);
console.log(`4. Share on social media!`);
console.log(`5. Track performance in Airtable by PID\n`);
