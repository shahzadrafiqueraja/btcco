const sharp = require('sharp');
const fs = require('fs');

const iconSvg = `
<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f172a" />
      <stop offset="100%" stop-color="#020617" />
    </linearGradient>
    <linearGradient id="btcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffb347" />
      <stop offset="50%" stop-color="#f7931a" />
      <stop offset="100%" stop-color="#d97706" />
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#f7931a" stop-opacity="0.3" />
      <stop offset="100%" stop-color="#f7931a" stop-opacity="0" />
    </radialGradient>
  </defs>

  <!-- Background with rounded corners -->
  <rect width="512" height="512" rx="115" fill="url(#bgGrad)" />
  <circle cx="256" cy="256" r="230" fill="url(#glow)" />

  <!-- Bitcoin circle badge -->
  <circle cx="256" cy="256" r="170" fill="url(#btcGrad)" stroke="#ffedd5" stroke-width="6" stroke-opacity="0.3" />

  <!-- Bitcoin Symbol -->
  <text x="256" y="325" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="220" font-weight="900" fill="#ffffff" text-anchor="middle">₿</text>
</svg>
`;

async function generateIcons() {
  console.log('Generating PWA and App icons...');
  const svgBuffer = Buffer.from(iconSvg);

  // 512x512 icon
  await sharp(svgBuffer)
    .resize(512, 512)
    .png()
    .toFile('public/icon-512.png');
  console.log('✅ Generated public/icon-512.png');

  // 192x192 icon
  await sharp(svgBuffer)
    .resize(192, 192)
    .png()
    .toFile('public/icon-192.png');
  console.log('✅ Generated public/icon-192.png');

  // Apple touch icon (180x180)
  await sharp(svgBuffer)
    .resize(180, 180)
    .png()
    .toFile('public/apple-touch-icon.png');
  console.log('✅ Generated public/apple-touch-icon.png');
}

generateIcons().catch(console.error);
