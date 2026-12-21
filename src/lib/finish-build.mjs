// After the build: static/_headers (the CSP, shared with the Hugo build and the teaser) into dist/, with one
// addition: the home's live strip may read meshcore-analyzer.eu, a domain of the organisation and so first
// party. And each language's 404 page from <lang>/404/index.html to
// <lang>/404.html, where Cloudflare looks for it. And a content hash on every stylesheet and script URL
// (/css/site.css?v=1a2b3c4d), in the pages and in the module imports, so a deploy never pairs new HTML with a
// stylesheet or script the browser still holds from before (they are cached for an hour, preview/cache.js).
// And _redirects: the short links (short-links.mjs).
// And sitemap.xml: every page with a canonical address and no noindex.
// And llms.txt: the languages the site shows, in place of {languages}.
// And in a right-to-left language, every radio value in the text (868 MHz) isolated left to right, so it does not
// read as MHz 868.
import { readFileSync, writeFileSync, renameSync, rmdirSync, existsSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';

export const FIRST_PARTY_CONNECT = 'https://meshcore-analyzer.eu';
export function siteHeaders(text) {
  if (!/connect-src 'self';/.test(text)) throw new Error("static/_headers: expected connect-src 'self'");
  const site = text.replace("connect-src 'self';", `connect-src 'self' ${FIRST_PARTY_CONNECT};`);
  // The calendar feeds on /meetings/: a calendar app goes by this type.
  return `${site.trimEnd()}\n\n/meetings/*.ics\n  Content-Type: text/calendar; charset=utf-8\n`;
}
import { fileURLToPath } from 'node:url';
import { ROOT, LANG_KEYS, LANGUAGES } from './site.mjs';
import { redirectsFile } from './short-links.mjs';

const ASSET = /((?:href|src)=")(\/(?:css|js|shell)\/[^"?#]+\.(?:css|js))(")/g;
const IMPORT = /(from\s+['"])(\.\/[^'"?#]+\.js)(['"])/g;

function files(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = `${dir}/${name}`;
    return statSync(path).isDirectory() ? files(path) : [path];
  });
}

// Writes ?v=<8 hex of the file's SHA-256> after every local stylesheet and script URL in the pages, and after the
// relative imports of the scripts in /js/. A URL whose file is missing is left as it is (check_site reports it).
export function versionAssets(out) {
  const hashes = new Map();
  const version = (path) => {
    if (!hashes.has(path)) {
      const file = `${out}${path.replace(/^\//, '')}`;
      hashes.set(path, existsSync(file) ? createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 8) : null);
    }
    return hashes.get(path);
  };
  const jsDir = `${out}js`;
  if (existsSync(jsDir)) {
    for (const file of files(jsDir).filter((f) => f.endsWith('.js'))) {
      const text = readFileSync(file, 'utf8');
      const next = text.replace(IMPORT, (m, a, rel, b) => {
        const v = version(`/js/${rel.slice(2)}`);
        return v ? `${a}${rel}?v=${v}${b}` : m;
      });
      if (next !== text) writeFileSync(file, next);
    }
  }
  for (const file of files(out).filter((f) => f.endsWith('.html'))) {
    const text = readFileSync(file, 'utf8');
    const next = text.replace(ASSET, (m, a, path, b) => {
      const v = version(path);
      return v ? `${a}${path}?v=${v}${b}` : m;
    });
    if (next !== text) writeFileSync(file, next);
  }
}

const CANONICAL = /<link rel="canonical" href="([^"]+)"/;
const NOINDEX = /<meta name="robots" content="[^"]*noindex/;

// The addresses for sitemap.xml: the canonical of every page that has one and is not noindex, sorted.
export function sitemapUrls(out) {
  return files(out).filter((f) => f.endsWith('.html')).flatMap((file) => {
    const text = readFileSync(file, 'utf8');
    const m = text.match(CANONICAL);
    return m && !NOINDEX.test(text) ? [m[1]] : [];
  }).sort();
}

export function sitemap(urls) {
  const items = urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</urlset>\n`;
}

// The languages after English, as a list in a sentence: "nl, de and fr".
export function llmsTxt(text, langs) {
  if (!text.includes('{languages}')) throw new Error('web/llms.txt: expected {languages}');
  const rest = langs.filter((l) => l !== 'en');
  const list = rest.length > 1 ? `${rest.slice(0, -1).join(', ')} and ${rest.at(-1)}` : rest.join('');
  return text.replace('{languages}', list);
}

// A radio value as tools/protected.py finds it: a number (or a range of two) and a unit.
const NUM = '[-\u2212+]?\\d+(?:[.,]\\d+)?';
const RADIO = new RegExp(`(?<![\\w.,\\-\u2212+])(?:${NUM}\\s?[-\u2013]\\s?)?${NUM}(?:[\\s\u00a0]+|&nbsp;|-)?(?:GHz|MHz|kHz|dBm|dBi|dB|mW|mAh|W)\\b`, 'g');
// Elements whose text is not touched: code stays as it is, and option, title and textarea hold plain text only.
const RAW = new Set(['script', 'style', 'pre', 'code', 'kbd', 'samp', 'option', 'title', 'textarea', 'bdi']);

// Wraps each radio value in the text of a page (not in tags, attributes or the elements above) in <bdi dir="ltr">.
export function isolateRadioValues(html) {
  let skip = 0;
  return html.split(/(<[^>]*>)/).map((part) => {
    const tag = part.match(/^<(\/?)([a-zA-Z][\w-]*)/);
    if (tag) {
      if (RAW.has(tag[2].toLowerCase()) && !part.endsWith('/>')) skip += tag[1] ? -1 : 1;
      return part;
    }
    return skip > 0 || part.startsWith('<') ? part : part.replace(RADIO, (m) => `<bdi dir="ltr">${m}</bdi>`);
  }).join('');
}

export function finishBuild() {
  return {
    name: 'meshcore-info:finish-build',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const out = fileURLToPath(dir);
        writeFileSync(`${out}_headers`, siteHeaders(readFileSync(`${ROOT}static/_headers`, 'utf8')));
        writeFileSync(`${out}_redirects`, redirectsFile());
        for (const lang of LANG_KEYS) {
          const from = `${out}${lang}/404/index.html`;
          if (!existsSync(from)) continue;
          renameSync(from, `${out}${lang}/404.html`);
          rmdirSync(`${out}${lang}/404`);
        }
        for (const lang of LANGUAGES.filter((l) => l.dir === 'rtl')) {
          if (!existsSync(`${out}${lang.key}`)) continue;
          for (const file of files(`${out}${lang.key}`).filter((f) => f.endsWith('.html'))) {
            writeFileSync(file, isolateRadioValues(readFileSync(file, 'utf8')));
          }
        }
        versionAssets(out);
        writeFileSync(`${out}sitemap.xml`, sitemap(sitemapUrls(out)));
        writeFileSync(`${out}llms.txt`, llmsTxt(readFileSync(`${out}llms.txt`, 'utf8'), LANG_KEYS));
      },
    },
  };
}
