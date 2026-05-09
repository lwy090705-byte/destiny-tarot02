#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Create tarot directory if it doesn't exist
const tarotDir = path.join(__dirname, '../public/tarot');
if (!fs.existsSync(tarotDir)) {
  fs.mkdirSync(tarotDir, { recursive: true });
}

// Generate 56 tarot card SVGs
for (let i = 1; i <= 56; i++) {
  const cardNum = String(i).padStart(2, '0');
  
  // Card-specific gradient colors (rainbow spectrum)
  const hue = (i / 56) * 360;
  const baseColor = `hsl(${hue}, 70%, 60%)`;
  const lightColor = `hsl(${hue}, 70%, 80%)`;
  
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 150" width="100" height="150">
  <defs>
    <linearGradient id="cardGrad${i}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${lightColor};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${baseColor};stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <!-- Card background -->
  <rect width="100" height="150" rx="8" fill="url(#cardGrad${i})"/>
  
  <!-- Card number top-left -->
  <text x="8" y="16" font-size="12" font-weight="bold" fill="white" opacity="0.8">${cardNum}</text>
  
  <!-- Card number bottom-right (rotated) -->
  <g transform="translate(92, 140) rotate(180)">
    <text x="0" y="0" font-size="12" font-weight="bold" fill="white" opacity="0.8">${cardNum}</text>
  </g>
  
  <!-- Center decoration -->
  <circle cx="50" cy="75" r="20" fill="none" stroke="white" stroke-width="1.5" opacity="0.6"/>
  <circle cx="50" cy="75" r="10" fill="white" opacity="0.3"/>
  
  <!-- Large number in center -->
  <text x="50" y="82" font-size="32" font-weight="bold" fill="white" text-anchor="middle" opacity="0.7">${i}</text>
  
  <!-- Border -->
  <rect x="2" y="2" width="96" height="146" rx="6" fill="none" stroke="white" stroke-width="1" opacity="0.4"/>
</svg>`;
  
  const filename = path.join(tarotDir, `card_${cardNum}.svg`);
  fs.writeFileSync(filename, svg);
  console.log(`✓ Created card_${cardNum}.svg`);
}

console.log('\n✓ All 56 tarot cards generated successfully!');
