#!/usr/bin/env node
/* eslint-disable no-console */
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const LOCALES_DIR = join(ROOT, 'src/lib/i18n/locales');

const TARGET_LANGUAGES = [
  { code: 'ar', googleCode: 'ar' },
  { code: 'ru', googleCode: 'ru' },
  { code: 'fr', googleCode: 'fr' },
  { code: 'de', googleCode: 'de' },
  { code: 'zh', googleCode: 'zh-CN' },
  { code: 'es', googleCode: 'es' },
  { code: 'hi', googleCode: 'hi' },
  { code: 'pt', googleCode: 'pt' },
  { code: 'sw', googleCode: 'sw' },
];

const PROTECTED_KEYS = new Set([
  'topbar_phone', 'topbar_email', 'href', 'image', 'icon', 'abbr', 'val',
  'cost', 'saving', 'price', 'rating', 'reviews', 'exp', 'success',
  'procedures', 'doctors', 'duration', 'n', 'initials', 'name', 'hospital',
  'accr', 'footer_copy',
]);

const PROTECTED_TOKENS = [
  'JCI', 'NABH', 'NABL', 'ISO', 'HIPAA', 'Apollo', 'Narayana', 'Medanta',
  'Fortis', 'Kokilaben', 'Max Super', 'AIIMS', 'Padma', 'FRCS', 'FISAR',
  'Panchakarma', 'Shirodhara', 'Rasayana', 'Kizhi', 'Pizhichil', 'Ayurveda',
  'Nix Healthcare', '₹', '@', 'http',
];

function isProtectedKey(k) { return PROTECTED_KEYS.has(k); }
function hasProtectedToken(v) { return PROTECTED_TOKENS.some((t) => v.includes(t)); }

function extractStrings(root) {
  const out = {};
  const visit = (node, path, parentKey) => {
    if (typeof node === 'string') {
      if (parentKey !== null && isProtectedKey(parentKey)) return;
      if (hasProtectedToken(node)) return;
      if (node.trim() === '') return;
      out[path] = node;
      return;
    }
    if (Array.isArray(node)) {
      node.forEach((c, i) => visit(c, `${path}/${i}`, null));
      return;
    }
    if (node && typeof node === 'object') {
      for (const [k, v] of Object.entries(node)) visit(v, `${path}/${k}`, k);
    }
  };
  visit(root, '', null);
  return out;
}

async function loadHomeSource() {
  const file = await readFile(join(ROOT, 'src/lib/data/home.ts'), 'utf8');
  let src = file
    .replace(/export\s+const\s+home\s*=/, 'const home =')
    .replace(/export\s+type[\s\S]*$/, '')
    .replace(/\s+as\s+const/g, '')
    .replace(/'\s+as\s+'[^']+'/g, '')
    .replace(/:\s*'[A-Z][A-Za-z]+'\s+as\s+const/g, '');
  src += '\nreturn home;';
  // eslint-disable-next-line no-new-func
  const fn = new Function(src);
  return fn();
}

async function translateOne(text, targetGoogleCode) {
  const url =
    'https://translate.googleapis.com/translate_a/single' +
    `?client=gtx&sl=en&tl=${encodeURIComponent(targetGoogleCode)}` +
    '&dt=t&q=' + encodeURIComponent(text);
  const res = await fetch(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36',
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for "${text.slice(0, 30)}"`);
  const json = await res.json();
  const chunks = (json?.[0] ?? []).map((row) => row?.[0] ?? '').join('');
  return chunks;
}

async function readExistingLocale(code) {
  const path = join(LOCALES_DIR, `${code}.json`);
  try {
    await access(path);
    return JSON.parse(await readFile(path, 'utf8'));
  } catch {
    return {};
  }
}

async function run() {
  await mkdir(LOCALES_DIR, { recursive: true });
  const home = await loadHomeSource();
  const strings = extractStrings(home);
  const paths = Object.keys(strings);
  console.log(`Extracted ${paths.length} translatable strings.`);

  await writeFile(
    join(LOCALES_DIR, 'en.json'),
    JSON.stringify(strings, null, 2) + '\n',
  );
  console.log('Wrote en.json (source).');

  for (const { code, googleCode } of TARGET_LANGUAGES) {
    console.log(`\n--- ${code} ---`);
    const existing = await readExistingLocale(code);
    const out = { ...existing };
    let fetched = 0;
    let skipped = 0;
    for (const p of paths) {
      const source = strings[p];
      const srcKey = `__src__${p}`;
      if (out[p] && out[srcKey] === source) {
        skipped += 1;
        continue;
      }
      try {
        const translated = await translateOne(source, googleCode);
        out[p] = translated;
        out[srcKey] = source;
        fetched += 1;
        if (fetched % 20 === 0) console.log(`  ${fetched} fetched...`);
        await new Promise((r) => setTimeout(r, 80));
      } catch (err) {
        console.warn(`  ! failed "${p}": ${err.message}`);
        out[p] = source;
      }
    }
    const valid = new Set(paths);
    for (const k of Object.keys(out)) {
      const realKey = k.startsWith('__src__') ? k.slice('__src__'.length) : k;
      if (!valid.has(realKey)) delete out[k];
    }
    await writeFile(
      join(LOCALES_DIR, `${code}.json`),
      JSON.stringify(out, null, 2) + '\n',
    );
    console.log(`Wrote ${code}.json (${fetched} fetched, ${skipped} cached).`);
  }
  console.log('\nDone.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
