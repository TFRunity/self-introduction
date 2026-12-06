const path = require('node:path');
const sharp = require('sharp');
const ridgeOutline = require('../../features/approach/ridge-outline.json');

const root = path.resolve(__dirname, '../..');
const crop = { left: 770, top: 154, width: 400, height: 464 };
const { width, height } = crop;
const ridgeSideInset = 24;
const cream = [255, 244, 202];
const gold = [255, 177, 80];
const shake = [
  [0, 0], [-2.4, .45], [1.5, -.4], [-1.6, .35], [2.4, -.5],
  [.25, .1], [-2.2, .5], [1.7, -.35], [-1.3, .3], [.6, -.15],
];

function smooth(value) {
  const t = Math.min(1, Math.max(0, value));
  return t * t * (3 - 2 * t);
}

function sample(pixels, x, y, channel) {
  const left = Math.floor(x);
  const top = Math.floor(y);
  const row = (top * width + left) * 3 + channel;
  const below = row + width * 3;
  const fx = x - left;
  const fy = y - top;
  return (pixels[row] * (1 - fx) + pixels[row + 3] * fx) * (1 - fy) +
    (pixels[below] * (1 - fx) + pixels[below + 3] * fx) * fy;
}

async function buildRidgeMasks() {
  function renderOutline(strokeWidth) {
    return sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"
      viewBox="${crop.left} ${crop.top} ${width} ${height}">
      <path d="${ridgeOutline.path}" fill="white" stroke="white" stroke-width="${strokeWidth}" stroke-linejoin="round"/>
    </svg>`)).extractChannel('alpha');
  }

  // The replacement stays opaque over the entire cutout and feathers into the still poster.
  const [silhouette, coverage] = await Promise.all([
    renderOutline(0).raw().toBuffer(),
    renderOutline(20).blur(2).raw().toBuffer(),
  ]);
  const movement = new Float32Array(width * height);

  for (let x = 0; x < width; x++) {
    let top = 0;
    while (top < height && !silhouette[top * width + x]) top++;
    if (top === height) continue;

    let bottom = height - 1;
    while (!silhouette[bottom * width + x]) bottom--;

    const side = smooth((x - ridgeSideInset) / 18) * smooth((width - ridgeSideInset - x) / 18);
    for (let y = Math.max(0, top - 8); y < bottom; y++) {
      const offset = y * width + x;
      // Move the skyline with the rock. Settle back into the still image at the clouds and flanks.
      movement[offset] = smooth((y - top + 8) / 6) * smooth((bottom - y - 3) / 19) * side;
    }
  }

  return { coverage, movement };
}

function makeAtlas(poster, ridge) {
  const atlasWidth = width * shake.length;
  const pixels = Buffer.alloc(atlasWidth * height * 4);

  for (const [frame, [dx, dy]] of shake.entries()) {
    // Both materials use the same subpixel displacement at the rock junction.
    for (let y = 12; y < height - 4; y++) {
      for (let x = 4; x < width - 4; x++) {
        const sx = x - dx;
        const sy = y - dy;
        const axis = 193.5;
        const radius = Math.max(1, (sy - 15) * .213);
        const distance = Math.abs(sx - axis);
        const spindle = smooth((radius - distance - 2) / 8) * smooth((sy - 15) / 16) * smooth((238 - sy) / 14);
        const edge = smooth((x - 3) / 19) * smooth((width - 4 - x) / 19);
        const pixel = y * width + x;
        const rock = ridge.coverage[pixel] / 255;
        const coverage = Math.max(spindle * edge, rock);
        if (!coverage) continue;

        // Project a helical band onto the taper. A complete turn wraps the phase
        // while the original tip, outer glow and lowest coil remain readable.
        const surface = (sx - axis) / radius;
        const paint = smooth((.91 - Math.abs(surface)) / .22) *
          smooth((sy - 35) / 16) * smooth((229 - sy) / 24);
        const azimuth = Math.asin(Math.max(-1, Math.min(1, surface)));
        const turns = Math.log1p(Math.max(0, sy - 20) / 65) * 4.12 + azimuth * .23 - frame / shake.length - .58;
        const band = smooth((Math.cos(turns * 2 * Math.PI) - .16) / .32);
        const shadow = (surface + .05) * 4;
        const offset = (y * atlasWidth + frame * width + x) * 4;
        const shift = Math.max(spindle, ridge.movement[pixel]);
        for (let channel = 0; channel < 3; channel++) {
          const rest = sample(poster, x - dx * shift, y - dy * shift, channel);
          const rotating = cream[channel] * (1 - band) + gold[channel] * band - shadow;
          pixels[offset + channel] = Math.round(Math.min(255, rest * (1 - paint) + rotating * paint));
        }
        pixels[offset + 3] = Math.round(coverage * 255);
      }
    }
  }

  return sharp(pixels, { raw: { width: atlasWidth, height, channels: 4 } });
}

async function build() {
  const [poster, ridge] = await Promise.all([
    sharp(path.join(root, 'public/assets/illustrations/approach.webp')).extract(crop).removeAlpha().raw().toBuffer(),
    buildRidgeMasks(),
  ]);
  await makeAtlas(poster, ridge).webp({ quality: 86, alphaQuality: 100 })
    .toFile(path.join(root, 'public/assets/animations/approach-drill-assembly.webp'));
}

build().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
