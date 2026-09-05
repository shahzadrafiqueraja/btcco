const fs = require('fs');
const sharp = require('sharp');

const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Background Gradient -->
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#090d16" />
      <stop offset="50%" stop-color="#0f172a" />
      <stop offset="100%" stop-color="#06090e" />
    </linearGradient>

    <!-- Orange Accent Glow -->
    <radialGradient id="orangeGlow" cx="20%" cy="30%" r="50%">
      <stop offset="0%" stop-color="#f7931a" stop-opacity="0.25" />
      <stop offset="60%" stop-color="#f7931a" stop-opacity="0.05" />
      <stop offset="100%" stop-color="#f7931a" stop-opacity="0" />
    </radialGradient>

    <!-- Subtle Blue Accent Glow -->
    <radialGradient id="blueGlow" cx="85%" cy="75%" r="45%">
      <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.18" />
      <stop offset="100%" stop-color="#3b82f6" stop-opacity="0" />
    </radialGradient>

    <!-- Bitcoin Gold Gradient -->
    <linearGradient id="btcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffb347" />
      <stop offset="50%" stop-color="#f7931a" />
      <stop offset="100%" stop-color="#d97706" />
    </linearGradient>

    <!-- Card Background -->
    <linearGradient id="cardGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#1e293b" stop-opacity="0.8" />
      <stop offset="100%" stop-color="#0f172a" stop-opacity="0.9" />
    </linearGradient>
  </defs>

  <!-- Background -->
  <rect width="1200" height="630" fill="url(#bgGrad)" />
  <rect width="1200" height="630" fill="url(#orangeGlow)" />
  <rect width="1200" height="630" fill="url(#blueGlow)" />

  <!-- Subtle Grid Lines -->
  <g stroke="#334155" stroke-opacity="0.25" stroke-width="1">
    <line x1="80" y1="0" x2="80" y2="630" />
    <line x1="280" y1="0" x2="280" y2="630" />
    <line x1="480" y1="0" x2="480" y2="630" />
    <line x1="680" y1="0" x2="680" y2="630" />
    <line x1="880" y1="0" x2="880" y2="630" />
    <line x1="1080" y1="0" x2="1080" y2="630" />
    <line x1="0" y1="120" x2="1200" y2="120" />
    <line x1="0" y1="260" x2="1200" y2="260" />
    <line x1="0" y1="400" x2="1200" y2="400" />
    <line x1="0" y1="540" x2="1200" y2="540" />
  </g>

  <!-- Header Branding: Logo + Title -->
  <g transform="translate(80, 80)">
    <!-- Bitcoin Circle Icon -->
    <circle cx="45" cy="45" r="45" fill="url(#btcGrad)" />
    <!-- White B Symbol -->
    <text x="45" y="58" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="44" font-weight="900" fill="#ffffff" text-anchor="middle">₿</text>

    <!-- BTCCO Brand Name -->
    <text x="110" y="56" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="52" font-weight="900" fill="#ffffff" letter-spacing="1">BTCCO<tspan fill="#f7931a">.ONLINE</tspan></text>
  </g>

  <!-- Main Headline -->
  <g transform="translate(80, 230)">
    <text x="0" y="0" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="56" font-weight="900" fill="#f8fafc" letter-spacing="-1">
      Free Bitcoin &amp; Crypto Calculators
    </text>
    <text x="0" y="58" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="26" font-weight="500" fill="#94a3b8">
      Professional quantitative suite for Bitcoiners, miners &amp; crypto traders.
    </text>
  </g>

  <!-- Feature Badges Cards -->
  <g transform="translate(80, 360)">
    <!-- Badge 1: 35+ Tools -->
    <g transform="translate(0, 0)">
      <rect width="230" height="76" rx="14" fill="url(#cardGrad)" stroke="#334155" stroke-width="1.5" />
      <text x="24" y="34" font-family="sans-serif" font-size="20">⚡</text>
      <text x="56" y="34" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="16" font-weight="700" fill="#f8fafc">35+ Pro Tools</text>
      <text x="56" y="56" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="13" fill="#94a3b8">DCA, PnL &amp; Tax</text>
    </g>

    <!-- Badge 2: 100% Free -->
    <g transform="translate(260, 0)">
      <rect width="230" height="76" rx="14" fill="url(#cardGrad)" stroke="#334155" stroke-width="1.5" />
      <text x="24" y="34" font-family="sans-serif" font-size="20">🛡️</text>
      <text x="56" y="34" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="16" font-weight="700" fill="#f8fafc">100% Free</text>
      <text x="56" y="56" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="13" fill="#94a3b8">No Sign-Up Needed</text>
    </g>

    <!-- Badge 3: Real-Time Feeds -->
    <g transform="translate(520, 0)">
      <rect width="240" height="76" rx="14" fill="url(#cardGrad)" stroke="#334155" stroke-width="1.5" />
      <text x="24" y="34" font-family="sans-serif" font-size="20">📊</text>
      <text x="56" y="34" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="16" font-weight="700" fill="#f8fafc">Real-Time Data</text>
      <text x="56" y="56" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="13" fill="#94a3b8">Live CoinGecko &amp; Halving</text>
    </g>

    <!-- Badge 4: 19 Languages -->
    <g transform="translate(790, 0)">
      <rect width="250" height="76" rx="14" fill="url(#cardGrad)" stroke="#f7931a" stroke-width="1.5" stroke-opacity="0.6" />
      <text x="24" y="34" font-family="sans-serif" font-size="20">🌐</text>
      <text x="56" y="34" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="16" font-weight="700" fill="#f7931a">19 Languages</text>
      <text x="56" y="56" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="13" fill="#94a3b8">Fully Localized</text>
    </g>
  </g>

  <!-- Footer Banner -->
  <g transform="translate(80, 520)">
    <line x1="0" y1="0" x2="1040" y2="0" stroke="#334155" stroke-width="1" />
    <text x="0" y="42" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="18" font-weight="600" fill="#64748b">
      Created by Jawad JD • Web &amp; Crypto Quantitative Tools
    </text>
    <text x="1040" y="42" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="18" font-weight="700" fill="#f7931a" text-anchor="end">
      https://btcco.online
    </text>
  </g>
</svg>
`;

async function generate() {
  console.log('Generating public/og-image.png via sharp...');
  await sharp(Buffer.from(svg))
    .png({ quality: 95 })
    .toFile('public/og-image.png');
  console.log('✅ Generated public/og-image.png (1200x630)');

  await sharp(Buffer.from(svg))
    .resize(1200, 600)
    .png({ quality: 90 })
    .toFile('public/twitter-image.png');
  console.log('✅ Generated public/twitter-image.png (1200x600)');
}

generate().catch(console.error);
