const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('Cleaning build directories (.next, dist, out)...');
['.next', 'dist', 'out'].forEach((dir) => {
  if (fs.existsSync(dir)) {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

console.log('Starting production build with 8GB heap...');
process.env.NODE_OPTIONS = (process.env.NODE_OPTIONS || '') + ' --max-old-space-size=8192';

execSync('npx next build --webpack', { stdio: 'inherit' });

// Ensure both 'dist' and 'out' exist for Cloudflare Pages and static hosting compatibility
const hasDist = fs.existsSync('dist');
const hasOut = fs.existsSync('out');

if (hasDist && !hasOut) {
  console.log('Syncing dist/ -> out/ for compatibility...');
  fs.cpSync('dist', 'out', { recursive: true });
} else if (hasOut && !hasDist) {
  console.log('Syncing out/ -> dist/ for Cloudflare Pages...');
  fs.cpSync('out', 'dist', { recursive: true });
}

// Copy Cloudflare-specific files (_redirects, _headers) to both output directories
['dist', 'out'].forEach((targetDir) => {
  if (fs.existsSync(targetDir)) {
    ['public/_redirects', 'public/_headers'].forEach((filePath) => {
      if (fs.existsSync(filePath)) {
        const fileName = path.basename(filePath);
        fs.copyFileSync(filePath, path.join(targetDir, fileName));
      }
    });
  }
});

if (fs.existsSync('dist')) {
  const filesCount = fs.readdirSync('dist').length;
  console.log(`✓ Cloudflare Pages output directory "dist" is ready (${filesCount} top-level entries).`);
} else {
  console.error('Error: "dist" directory was not found after build!');
  process.exit(1);
}
