import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadEnv } from 'vite';

const rootDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const postsDir = path.join(rootDir, 'src', 'content', 'posts');
const distDir = path.join(rootDir, 'dist');
const env = loadEnv('production', rootDir, 'VITE_');
const siteUrl = (env.VITE_SITE_URL || 'https://tufisioblog.com').replace(/\/+$/, '');
const siteName = env.VITE_SITE_NAME || 'TuFisioBlog';

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function readFrontmatterValue(frontmatter, key) {
  const line = frontmatter.split(/\r?\n/).find((item) => item.startsWith(`${key}:`));
  if (!line) throw new Error(`Missing "${key}" in blog post frontmatter.`);

  const value = line.slice(key.length + 1).trim();
  if (value.startsWith('"') && value.endsWith('"')) return JSON.parse(value);
  if (value.startsWith("'") && value.endsWith("'")) return value.slice(1, -1);
  return value;
}

function replaceMeta(html, attribute, key, value) {
  const tag = new RegExp(`<meta\\s+${attribute}="${key}"[^>]*>`, 'i');
  const replacement = `<meta ${attribute}="${key}" content="${escapeHtml(value)}" />`;
  if (!tag.test(html)) throw new Error(`Missing <meta ${attribute}="${key}"> in dist/index.html.`);
  return html.replace(tag, replacement);
}

async function generatePostPage(fileName, baseHtml) {
  const raw = await readFile(path.join(postsDir, fileName), 'utf8');
  const frontmatter = raw.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)?.[1];
  if (!frontmatter) throw new Error(`Invalid frontmatter in ${fileName}.`);

  const slug = readFrontmatterValue(frontmatter, 'slug');
  if (!/^[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*$/.test(slug)) {
    throw new Error(`Invalid blog post slug "${slug}" in ${fileName}.`);
  }

  const title = readFrontmatterValue(frontmatter, 'title');
  const description = readFrontmatterValue(frontmatter, 'excerpt');
  const image = new URL(readFrontmatterValue(frontmatter, 'image'), `${siteUrl}/`).href;
  const url = `${siteUrl}/blog/${slug}`;

  let html = baseHtml.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(`${title} | ${siteName}`)}</title>`,
  );
  html = replaceMeta(html, 'name', 'description', description);
  html = replaceMeta(html, 'property', 'og:type', 'article');
  html = replaceMeta(html, 'property', 'og:title', `${title} | ${siteName}`);
  html = replaceMeta(html, 'property', 'og:description', description);
  html = replaceMeta(html, 'property', 'og:image', image);
  html = replaceMeta(html, 'name', 'twitter:title', `${title} | ${siteName}`);
  html = replaceMeta(html, 'name', 'twitter:description', description);
  html = replaceMeta(html, 'name', 'twitter:image', image);
  html = html.replace(
    '</title>',
    `</title>\n    <link rel="canonical" href="${escapeHtml(url)}" />\n    <meta property="og:url" content="${escapeHtml(url)}" />`,
  );

  const outputDir = path.join(distDir, 'blog', slug);
  await mkdir(outputDir, { recursive: true });
  await writeFile(path.join(outputDir, 'index.html'), html);
}

const baseHtml = await readFile(path.join(distDir, 'index.html'), 'utf8');
const postFiles = (await readdir(postsDir)).filter((fileName) => fileName.endsWith('.md'));
await Promise.all(postFiles.map((fileName) => generatePostPage(fileName, baseHtml)));
