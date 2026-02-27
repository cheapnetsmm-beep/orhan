const sharp = require('sharp');
const path = require('path');

const images = [
  { file: 'topfollow-hero-visual.png', width: 1200, quality: 82 },
  { file: 'topfollow-features-visual.png', width: 1200, quality: 82 },
  { file: 'topfollow-phone-mockup.png', width: 800, quality: 82 },
  { file: 'topfollow-how-it-works.png', width: 1200, quality: 82 },
  { file: 'topfollow-growth-stats.png', width: 1200, quality: 82 },
  { file: 'topfollow-promo-visual.png', width: 600, quality: 85 },
];

const dir = __dirname;

(async () => {
  for (const img of images) {
    const src = path.join(dir, img.file);
    const tmp = path.join(dir, '_tmp_' + img.file);
    try {
      const info = await sharp(src)
        .resize({ width: img.width, withoutEnlargement: true })
        .png({ quality: img.quality, compressionLevel: 9, palette: true })
        .toFile(tmp);

      const fs = require('fs');
      const before = fs.statSync(src).size;
      const after = fs.statSync(tmp).size;
      fs.renameSync(tmp, src);

      const savedPct = Math.round((1 - after / before) * 100);
      console.log(`✓ ${img.file}: ${(before/1024/1024).toFixed(2)}MB → ${(after/1024/1024).toFixed(2)}MB (−${savedPct}%)`);
    } catch (e) {
      console.error(`✗ ${img.file}: ${e.message}`);
    }
  }
  console.log('\nDone! All images compressed.');
})();
