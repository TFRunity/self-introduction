const path = require('node:path');
const sharp = require('sharp');

const root = path.resolve(__dirname, '../..');
const crop = { left: 770, top: 154, width: 400, height: 464 };
const { width, height } = crop;
const cream = [255, 244, 202];
const gold = [255, 177, 80];
// Ridge and foreground-cloud boundaries in the original illustration's coordinates.
const ridgeOutline = `M 770 503 L 795 485 810 491 834 481 859 425 891 413 907 418
  909 427 922 407 938 400 944 398 951 401 957 391 968 391 979 382 994 387
  1003 393 1010 396 1017 413 1031 408 1049 417 1055 434 1073 428 1088 436
  1099 459 1109 461 1116 469 1124 463 1138 470 1146 474 1158 471 1168 485
  1147 498 1120 510 1108 506 1097 498 1078 503 1067 516 1054 522 1040 533
  1017 539 995 546 976 546 970 530 959 520 951 511 926 507 904 509 888 514
  878 523 876 531 864 534 852 545 851 560 835 568 820 574 808 567 807 555
  801 544 793 536 770 532 Z`;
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

async function buildRockMask() {
  const outline = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"
    viewBox="${crop.left} ${crop.top} ${width} ${height}">
    <path d="${ridgeOutline}" fill="white"/>
  </svg>`);
  const silhouette = await sharp(outline).extractChannel('alpha').raw().toBuffer();
  const inset = Buffer.alloc(width * height);

  // Keep the feather and all shifted samples inside the traced rock edge.
  for (let y = 5; y < height - 5; y++) {
    for (let x = 5; x < width - 5; x++) {
      const offset = y * width + x;
      inset[offset] = Math.min(
        silhouette[offset - 5 * width - 5], silhouette[offset - 5 * width + 5],
        silhouette[offset + 5 * width - 5], silhouette[offset + 5 * width + 5],
        silhouette[offset],
      );
    }
  }

  return sharp(inset, { raw: { width, height, channels: 1 } })
    .blur(2).extractChannel(0).raw().toBuffer();
}

function makeAtlas(poster, rockMask) {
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
        const sourcePixel = Math.round(sy) * width + Math.round(sx);
        const rock = Math.min(rockMask[y * width + x], rockMask[sourcePixel]) / 255;
        const edge = smooth((x - 3) / 19) * smooth((width - 4 - x) / 19);
        const coverage = Math.max(spindle, rock) * edge;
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
        for (let channel = 0; channel < 3; channel++) {
          const rest = sample(poster, sx, sy, channel);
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
  const [poster, rockMask] = await Promise.all([
    sharp(path.join(root, 'public/assets/illustrations/approach.webp')).extract(crop).removeAlpha().raw().toBuffer(),
    buildRockMask(),
  ]);
  await makeAtlas(poster, rockMask).webp({ quality: 86, alphaQuality: 100 })
    .toFile(path.join(root, 'public/assets/animations/approach-drill-assembly.webp'));
}

build().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
