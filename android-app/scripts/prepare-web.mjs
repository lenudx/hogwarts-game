import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const appDir = resolve(import.meta.dirname, '..');
const repoDir = resolve(appDir, '..');
const webDir = resolve(appDir, 'www');

await mkdir(webDir, { recursive: true });

const sourceHtml = await readFile(resolve(repoDir, 'hogwarts.html'), 'utf8');
const html = sourceHtml
  .replace(/<title>[^<]*<\\/title>/i, '<title>Arcanova</title>')
  .replace(
    /<meta name="viewport" content="([^"]*)">/i,
    '<meta name="viewport" content="$1, viewport-fit=cover"><meta name="theme-color" content="#0B211A">'
  )
  .replace(
    '</head>',
    `<style id="arcanova-native-adaptation">
      :root { color-scheme: light; }
      html, body { overscroll-behavior: none; }
      body { -webkit-text-size-adjust: 100%; }
      header { padding-top: max(6px, env(safe-area-inset-top)); }
      #input-bar { padding-bottom: max(16px, env(safe-area-inset-bottom)); }
      input, textarea, select { font-size: 16px; }
      button, a { touch-action: manipulation; }
    </style></head>`
  );

await writeFile(resolve(webDir, 'index.html'), html, 'utf8');

for (const file of [
  'campus-life.js',
  'campus-world.js',
  'personal-home.js',
  'private-terminal-personality.js'
]) {
  await copyFile(resolve(repoDir, file), resolve(webDir, file));
}

console.log('Arcanova web bundle prepared from the existing game source.');
