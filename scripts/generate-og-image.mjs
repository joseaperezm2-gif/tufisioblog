import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const LOGO = 'src/assets/logos/logo-original.webp';
const OUT_DIR = 'public';
const OUT = join(OUT_DIR, 'og-image.jpg');

const WIDTH = 1200;
const HEIGHT = 630;

if (!existsSync(OUT_DIR)) {
  await mkdir(OUT_DIR, { recursive: true });
}

const brandPrimary = { r: 92, g: 100, b: 94 };
const brandCream = { r: 249, g: 242, b: 236 };
const brandDark = { r: 45, g: 57, b: 40 };

const svgOverlay = Buffer.from(`
<svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="rgb(${brandPrimary.r}, ${brandPrimary.g}, ${brandPrimary.b})" />
      <stop offset="100%" stop-color="rgb(${brandDark.r}, ${brandDark.g}, ${brandDark.b})" />
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#bg)" />
  <rect x="0" y="0" width="${WIDTH}" height="${HEIGHT}" fill="rgb(${brandPrimary.r}, ${brandPrimary.g}, ${brandPrimary.b})" fill-opacity="0.85" />
  <text x="80" y="160" font-family="Poppins, system-ui, sans-serif" font-size="28" font-weight="600" letter-spacing="4" fill="rgb(${brandCream.r}, ${brandCream.g}, ${brandCream.b})" fill-opacity="0.85">FISIOTERAPIA A DOMICILIO</text>
  <text x="80" y="320" font-family="Poppins, system-ui, sans-serif" font-size="76" font-weight="700" fill="#ffffff">Cuida tu salud</text>
  <text x="80" y="410" font-family="Poppins, system-ui, sans-serif" font-size="76" font-weight="700" fill="#ffffff">y olvidate del dolor</text>
  <text x="80" y="490" font-family="DM Sans, system-ui, sans-serif" font-size="32" font-weight="400" fill="rgb(${brandCream.r}, ${brandCream.g}, ${brandCream.b})" fill-opacity="0.9">Jose Antonio Perez Marco - Murcia</text>
  <rect x="80" y="540" width="120" height="4" fill="rgb(${brandCream.r}, ${brandCream.g}, ${brandCream.b})" />
  <text x="80" y="585" font-family="DM Sans, system-ui, sans-serif" font-size="24" font-weight="400" fill="rgb(${brandCream.r}, ${brandCream.g}, ${brandCream.b})" fill-opacity="0.75">+34 681 216 184</text>
</svg>
`);

if (existsSync(LOGO)) {
  const logo = await sharp(LOGO)
    .resize({ width: 200, withoutEnlargement: true })
    .png()
    .toBuffer();
  await sharp({
    create: {
      width: WIDTH,
      height: HEIGHT,
      channels: 3,
      background: brandPrimary,
    },
  })
    .composite([
      { input: svgOverlay, top: 0, left: 0 },
      { input: logo, top: 80, left: WIDTH - 200 - 80 },
    ])
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(OUT);
  console.log(`Generado: ${OUT} (${WIDTH}x${HEIGHT})`);
} else {
  await sharp({
    create: {
      width: WIDTH,
      height: HEIGHT,
      channels: 3,
      background: brandPrimary,
    },
  })
    .composite([{ input: svgOverlay, top: 0, left: 0 }])
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(OUT);
  console.log(`Generado: ${OUT} (${WIDTH}x${HEIGHT})`);
}
