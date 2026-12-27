import sharp from 'sharp';
import { readdir, mkdir, stat } from 'node:fs/promises';
import { join, parse } from 'node:path';
import { existsSync } from 'node:fs';

const SRC = 'downloads/images';
const SRC_LOGOS = 'downloads/logo';
const DEST = 'src/assets/images';
const DEST_LOGOS = 'src/assets/logos';
const PUBLIC_DIR = 'public';

async function ensureDir(dir) {
  if (!existsSync(dir)) {
    await mkdir(dir, { recursive: true });
  }
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

async function optimizeImage(srcPath, destDir, options = {}) {
  const { name, ext } = parse(srcPath);
  const input = sharp(srcPath, { failOn: 'none' });
  const metadata = await input.metadata();
  const originalWidth = metadata.width || 1280;
  const isLogo = (options.isLogo ?? false);
  const isPng = ext.toLowerCase() === '.png';
  const maxWidth = isLogo ? 800 : 1920;
  const targetWidth = Math.min(originalWidth, maxWidth);

  const outFile = join(destDir, `${name}.webp`);
  await ensureDir(destDir);

  const beforeSize = (await stat(srcPath)).size;

  if (isLogo) {
    await sharp(srcPath)
      .resize({ width: 600, withoutEnlargement: true })
      .webp({ quality: 92, nearLossless: true })
      .toFile(outFile);
  } else {
    await sharp(srcPath)
      .resize({ width: targetWidth, withoutEnlargement: true })
      .webp({ quality: 82, effort: 4 })
      .toFile(outFile);
  }

  const afterSize = (await stat(outFile)).size;
  const ratio = ((1 - afterSize / beforeSize) * 100).toFixed(1);
  console.log(`  ${name}.webp: ${formatBytes(beforeSize)} -> ${formatBytes(afterSize)} (${ratio}% menor)`);

  if (isPng && !isLogo) {
    const pngOut = join(destDir, `${name}.png`);
    await sharp(srcPath)
      .resize({ width: targetWidth, withoutEnlargement: true })
      .png({ compressionLevel: 9, palette: true })
      .toFile(pngOut);
  }
}

async function processDirectory(srcDir, destDir, options = {}) {
  if (!existsSync(srcDir)) {
    console.log(`  [SKIP] ${srcDir} no existe`);
    return;
  }
  await ensureDir(destDir);
  const files = await readdir(srcDir);
  for (const file of files) {
    if (file.startsWith('.')) continue;
    const srcPath = join(srcDir, file);
    const stats = await stat(srcPath);
    if (stats.isFile()) {
      await optimizeImage(srcPath, destDir, options);
    }
  }
}

console.log('=== Optimizando imagenes de contenido ===');
await processDirectory(SRC, DEST);

console.log('\n=== Optimizando logos ===');
await processDirectory(SRC_LOGOS, DEST_LOGOS, { isLogo: true });

console.log('\n=== Generando favicons desde el logo ===');
const logoPath = join(SRC_LOGOS, 'logo-original.png');
if (existsSync(logoPath)) {
  await ensureDir(PUBLIC_DIR);
  await sharp(logoPath)
    .resize(32, 32, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
    .webp({ quality: 90 })
    .toFile(join(PUBLIC_DIR, 'favicon-32x32.webp'));
  console.log('  public/favicon-32x32.webp');

  await sharp(logoPath)
    .resize(192, 192, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
    .webp({ quality: 90 })
    .toFile(join(PUBLIC_DIR, 'favicon-192x192.webp'));
  console.log('  public/favicon-192x192.webp');

  await sharp(logoPath)
    .resize(180, 180, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
    .webp({ quality: 90 })
    .toFile(join(PUBLIC_DIR, 'apple-touch-icon.webp'));
  console.log('  public/apple-touch-icon.webp');
}

console.log('\nListo.');
