const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const src = path.join(__dirname, 'topfollow-icon-source.png');
const dir = __dirname;

const sizes = [
  { name: 'favicon-16x16.png',           size: 16  },
  { name: 'favicon-32x32.png',           size: 32  },
  { name: 'favicon-48x48.png',           size: 48  },
  { name: 'apple-touch-icon.png',        size: 180 },
  { name: 'android-chrome-192x192.png',  size: 192 },
  { name: 'android-chrome-512x512.png',  size: 512 },
  { name: 'og-icon.png',                 size: 512 },
];

(async () => {
  for (const { name, size } of sizes) {
    const out = path.join(dir, name);
    await sharp(src).resize(size, size).png({ quality: 90, compressionLevel: 9 }).toFile(out);
    const kb = Math.round(fs.statSync(out).size / 1024);
    console.log(`✓ ${name} (${size}x${size}) — ${kb}KB`);
  }

  // Create favicon.ico from 16, 32, 48 sizes using raw buffers
  // We'll just use the 32x32 as favicon.ico (rename)
  const ico32 = path.join(dir, 'favicon-32x32.png');
  fs.copyFileSync(ico32, path.join(dir, 'favicon.ico'));
  console.log('✓ favicon.ico (copy of 32x32)');

  console.log('\n✅ All favicons generated.');
})();
