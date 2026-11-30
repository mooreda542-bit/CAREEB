const fs = require('fs');
const path = require('path');

const manifestPath = path.resolve('client/public/images/asset-manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

console.log('Verifying ' + manifest.length + ' image assets from manifest...');

let validCount = 0;
for (const [idx, item] of manifest.entries()) {
  const fullPath = path.resolve('client/public', '.' + item.path);
  if (!fs.existsSync(fullPath)) {
    console.error(`[FAIL] File missing: ${fullPath}`);
    process.exit(1);
  }
  const stat = fs.statSync(fullPath);
  if (stat.size < 1000) {
    console.error(`[FAIL] File too small (${stat.size} bytes): ${fullPath}`);
    process.exit(1);
  }
  const fd = fs.openSync(fullPath, 'r');
  const buf = Buffer.alloc(12);
  fs.readSync(fd, buf, 0, 12, 0);
  fs.closeSync(fd);
  const isWebp = buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP';
  if (!isWebp) {
    console.error(`[FAIL] Header is not WEBP: ${fullPath}`);
    process.exit(1);
  }
  validCount++;
  console.log(`[PASS] ${idx + 1}/${manifest.length}: ${item.path} (${stat.size} bytes) - ${item.title}`);
}

console.log(`\nAll ${validCount} assets successfully verified as valid WebP images!`);
