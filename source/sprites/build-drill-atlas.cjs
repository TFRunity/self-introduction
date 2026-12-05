const path = require('node:path');
const sharp = require('sharp');
const root = path.resolve(__dirname, '../..');

const width = 144;
const height = 142;
// Measured spindle tip, visible bottom and base radius in the 396px plates.
const guides = [
  [207, 143, 264, 36], [202, 116, 260, 40], [199, 82, 257, 42],
  [202, 61, 253, 45], [200, 25, 244, 51], [202, 24, 254, 51],
  [202, 42, 255, 48], [199, 79, 259, 44], [198, 107, 260, 40],
  [200, 137, 264, 38],
];

function ease(value) {
  const x = Math.min(1, Math.max(0, value));
  return x * x * (3 - 2 * x);
}

async function makeFrame(index, [tipX, tipY, baseY, radius], restingPlate) {
  const filename = String(index).padStart(2, '0') + '.webp';
  const original = await sharp(path.join(root, 'public/assets/animations/drill/', filename))
    .ensureAlpha().raw().toBuffer();
  const tile = Buffer.alloc(width * height * 4);

  for (let y = 0; y < height; y++) {
    const progress = (y - 15) / 121;
    const sourceY = tipY + (baseY - tipY) * progress;
    const maxX = 5 + 32 * Math.max(0, progress);
    for (let x = 0; x < width; x++) {
      const dx = x - 72;
      const sourceX = tipX + dx * radius / 36;
      // Feather only the center of the spindle. The resting plate supplies
      // the tip, reflected glow and intact junction with the mountain.
      const restingPixel = ((y + 128) * 396 + x + 136) * 4;
      const restingGold = ease((restingPlate[restingPixel] - restingPlate[restingPixel + 2] + 8) / 24);
      const coverage = ease((maxX - Math.abs(dx)) / 8) *
        ease((y - 19) / 13) * ease((132 - y) / 15) *
        restingGold * (restingPlate[restingPixel + 3] / 255);
      if (!coverage) continue;
      const sx = Math.floor(sourceX);
      const sy = Math.floor(sourceY);
      if (sx < 0 || sx >= 395 || sy < 0 || sy >= 395) continue;

      const row = (sy * 396 + sx) * 4;
      const below = row + 396 * 4;
      const fx = sourceX - sx;
      const fy = sourceY - sy;
      const target = (y * width + x) * 4;
      for (let channel = 0; channel < 4; channel++) {
        const top = original[row + channel] * (1 - fx) + original[row + 4 + channel] * fx;
        const bottom = original[below + channel] * (1 - fx) + original[below + 4 + channel] * fx;
        tile[target + channel] = Math.round((top * (1 - fy) + bottom * fy) * (channel === 3 ? coverage : 1));
      }
      // Keep the warm spindle and its glow where the original plate meets blue rock.
      if (y >= 108) tile[target + 3] *= ease((tile[target] - tile[target + 2] + 16) / 20);
    }
  }
  return sharp(tile, {raw: {width, height, channels: 4}}).png().toBuffer();
}

(async () => {
  const restingPlate = await sharp(path.join(root, 'public/assets/animations/drill/00.webp'))
    .ensureAlpha().raw().toBuffer();
  const frames = await Promise.all(guides.map((guide, index) => makeFrame(index, guide, restingPlate)));
  await sharp({create: {width: width * frames.length, height, channels: 4, background: '#00000000'}})
    .composite(frames.map((input, index) => ({input, left: index * width, top: 0})))
    .webp({quality: 86, alphaQuality: 100})
    .toFile(path.join(root, 'public/assets/animations/drill-spin.webp'));
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
