import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { extname, resolve } from 'node:path';

const appDir = resolve(import.meta.dirname, '..');
const repoDir = resolve(appDir, '..');
const webDir = resolve(appDir, 'www');
const assetsDir = resolve(webDir, 'assets');

await mkdir(webDir, { recursive: true });
await mkdir(assetsDir, { recursive: true });

const moduleFiles = [
  'campus-life.js',
  'campus-world.js',
  'personal-home.js',
  'private-terminal-personality.js'
];

let html = await readFile(resolve(repoDir, 'hogwarts.html'), 'utf8');
const moduleSources = new Map();
for (const file of moduleFiles) {
  moduleSources.set(file, await readFile(resolve(repoDir, file), 'utf8'));
}

// Include the local reply-banner artwork. This file was previously omitted
// from the Capacitor bundle, leaving the date/location/weather header blank.
for (const file of ['hogwarts-header-background.svg', 'hogwarts-header-banner.svg']) {
  try {
    await copyFile(resolve(repoDir, file), resolve(webDir, file));
  } catch {
    console.warn('Optional local artwork not found: ' + file);
  }
}

// Download image references during the APK build and rewrite them to local
// asset paths. The installed app no longer depends on image CDNs at runtime.
const imageHosts = new Set([
  'images.unsplash.com',
  'commons.wikimedia.org',
  'upload.wikimedia.org',
  'cdn.tangra.link',
  'astraname.com',
  'media-photos.depop.com',
  'www.ilrestodelcarlino.it'
]);
const allSources = [html, ...moduleSources.values()];
const urlPattern = /https?:\/\/[^\s"'<>]+/g;
const remoteUrls = new Set();

for (const source of allSources) {
  for (const match of source.matchAll(urlPattern)) {
    const candidate = match[0].replace(/[),.;]+$/, '');
    try {
      const parsed = new URL(candidate);
      const hasImageExtension = /\.(?:svg|png|jpe?g|webp|gif|avif)$/i.test(parsed.pathname);
      if (hasImageExtension || imageHosts.has(parsed.hostname)) remoteUrls.add(candidate);
    } catch {}
  }
}

const replacements = new Map();
let downloaded = 0;
let skipped = 0;

for (const remoteUrl of remoteUrls) {
  try {
    const response = await fetch(remoteUrl, {
      redirect: 'follow',
      signal: AbortSignal.timeout(20000)
    });
    if (!response.ok) throw new Error('HTTP ' + response.status);

    const contentType = (response.headers.get('content-type') || '')
      .split(';')[0].trim().toLowerCase();
    if (!contentType.startsWith('image/')) {
      throw new Error('response is not an image (' + (contentType || 'unknown') + ')');
    }

    const bytes = Buffer.from(await response.arrayBuffer());
    if (!bytes.length || bytes.length > 15 * 1024 * 1024) {
      throw new Error('empty image or image larger than 15 MB');
    }

    const extByType = {
      'image/jpeg': '.jpg',
      'image/png': '.png',
      'image/webp': '.webp',
      'image/gif': '.gif',
      'image/svg+xml': '.svg',
      'image/avif': '.avif'
    };
    const ext = extByType[contentType] || extname(new URL(remoteUrl).pathname) || '.img';
    const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 16);
    const filename = hash + ext;

    await writeFile(resolve(assetsDir, filename), bytes);
    replacements.set(remoteUrl, './assets/' + filename);
    downloaded++;
  } catch (error) {
    skipped++;
    console.warn('Image retained as remote fallback: ' + remoteUrl + ' (' + error.message + ')');
  }
}

for (const [remoteUrl, localUrl] of replacements) {
  html = html.split(remoteUrl).join(localUrl);
  for (const [file, source] of moduleSources) {
    moduleSources.set(file, source.split(remoteUrl).join(localUrl));
  }
}

html = html
  .replace('<title>霍格沃茨模拟器</title>', '<title>Arcanova</title>')
  .replace(
    /<meta name="viewport" content="([^"]*)">/i,
    '<meta name="viewport" content="$1, viewport-fit=cover"><meta name="theme-color" content="#0B211A">'
  )
  .replace(
    '</head>',
    '<style id="arcanova-native-adaptation">' +
      ':root { color-scheme: light; }' +
      'html, body { overscroll-behavior: none; }' +
      'body { -webkit-text-size-adjust: 100%; }' +
      'header { padding-top: max(6px, env(safe-area-inset-top)); }' +
      '#input-bar { padding-bottom: max(16px, env(safe-area-inset-bottom)); }' +
      'input, textarea, select { font-size: 16px; }' +
      'button, a { touch-action: manipulation; }' +
    '</style></head>'
  );

await writeFile(resolve(webDir, 'index.html'), html, 'utf8');
for (const [file, source] of moduleSources) {
  await writeFile(resolve(webDir, file), source, 'utf8');
}

console.log('Arcanova bundle prepared. Local images: ' + downloaded + '; remote fallbacks: ' + skipped + '.');
