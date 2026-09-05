const { execSync } = require('child_process');
const fs = require('fs');

console.log('Cleaning .next directory...');
if (fs.existsSync('.next')) {
  fs.rmSync('.next', { recursive: true, force: true });
}

console.log('Starting production build with 8GB heap...');
process.env.NODE_OPTIONS = (process.env.NODE_OPTIONS || '') + ' --max-old-space-size=8192';

execSync('npx next build --webpack', { stdio: 'inherit' });
