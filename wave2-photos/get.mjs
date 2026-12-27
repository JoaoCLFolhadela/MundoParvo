// Temporary: fills the new countries' placeholder photos. Delete this folder once they are in.
//   node wave2-photos/get.mjs [country ...]      run from the repo root; needs ffmpeg
// Each entry of images-<country>.json takes "file" (a Commons title), "alt" (more of them) or "wiki"
// (an English Wikipedia article, whose lead image is used). To change a picture, set "file" and run again.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const UA = 'atlas-photo-fetch/1.0 (educational atlas; occasional manual runs)';
const COMMONS = 'https://commons.wikimedia.org/w/api.php';
const RECORD = 'scripts/photos.json';
const FREE = /^(public domain|pd\b.*|cc0( 1\.0)?|cc by(-sa)? [1-4]\.\d( [a-z]{2,3})?|cc by(-sa)? [1-4]\.\d migrated)$/i;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function request(url, pause) {
  for (let i = 0; i < 6; i++) {
    await sleep(pause);
    const res = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(60000) }).catch(() => null);
    if (res?.ok) return res;
    if (res && res.status !== 429 && res.status < 500) throw new Error(`HTTP ${res.status} ${url}`);
    const wait = Number(res?.headers.get('retry-after')) || 30 * 2 ** i;
    console.error(`  waiting ${wait}s`);
    await sleep(wait * 1000);
  }
  throw new Error(`gave up on ${url}`);
}
const query = async (base, params) => (await request(`${base}?${new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', ...params })}`, 2000)).json();
const plain = (html = '') => html.replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&#0?39;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const title = (f) => (f.startsWith('File:') ? f : `File:${f}`).replace(/_/g, ' ');

async function info(file) {
  const data = await query(COMMONS, { prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: '960', titles: file });
  const p = data.query.pages[0];
  const i = p.imageinfo?.[0];
  if (!i || !/jpeg|png|webp/.test(i.mime)) return null;
  const licence = plain(i.extmetadata?.LicenseShortName?.value);
  if (!FREE.test(licence)) return null;
  const author = plain(i.extmetadata?.Artist?.value).replace(/^User:/, '').slice(0, 60) || 'Unknown author';
  return { file: p.title, author, licence, page: i.descriptionurl, thumb: i.thumburl ?? i.url };
}
async function lead(article) {
  const data = await query('https://en.wikipedia.org/w/api.php', { prop: 'pageimages', piprop: 'name', redirects: '1', titles: article });
  const name = data.query.pages[0]?.pageimage;
  return name ? title(name) : null;
}

/** Credits sit inside single-quoted strings in the .ts files */
const quoted = (s) => s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
function swap(country, from, to) {
  const dir = `src/data/countries/${country}`;
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.ts'))) {
    const text = fs.readFileSync(`${dir}/${f}`, 'utf8');
    // a placeholder such as CREDIT_cuenca must not also match inside a longer one
    const parts = /^(CREDIT|PAGE)_/.test(from) ? text.split(new RegExp(`${from}(?![\\w-])`)) : text.split(from);
    if (parts.length > 1) fs.writeFileSync(`${dir}/${f}`, parts.join(to));
  }
}

const record = JSON.parse(fs.readFileSync(RECORD, 'utf8'));
const only = process.argv.slice(2);
const missing = [];
for (const spec of fs.readdirSync('wave2-photos').filter((f) => f.startsWith('images-'))) {
  const country = spec.slice(7, -5);
  if (only.length && !only.includes(country)) continue;
  for (const e of JSON.parse(fs.readFileSync(`wave2-photos/${spec}`, 'utf8'))) {
    if (e.path.endsWith('.svg')) { missing.push(`${country} ${e.path} (flag)`); continue; }
    const target = `src/data/countries/${country}/${e.path}`;
    const had = record[target];
    if (had && fs.existsSync(target) && (!e.file || title(e.file) === had.file)) continue;
    try {
      const names = [e.file, ...(e.alt ?? [])].filter(Boolean).map(title);
      if (!names.length && e.wiki) { const l = await lead(e.wiki); if (l) names.push(l); }
      let pick = null;
      for (const n of names) if ((pick = await info(n))) break;
      if (!pick) { missing.push(`${country} ${e.path}: ${e.shows}`); continue; }
      const res = await request(pick.thumb, 5000);
      fs.writeFileSync(`${target}.tmp`, Buffer.from(await res.arrayBuffer()));
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', `${target}.tmp`, '-vf',
        "scale=w='min(900,iw)':h='min(1200,ih)':force_original_aspect_ratio=decrease,format=yuvj420p",
        '-frames:v', '1', '-q:v', '4', '-map_metadata', '-1', '-f', 'mjpeg', target]);
      fs.rmSync(`${target}.tmp`);
      swap(country, had ? quoted(`${had.author}, ${had.licence}`) : e.credit, quoted(`${pick.author}, ${pick.licence}`));
      if (e.page) swap(country, had ? had.page : e.page, pick.page);
      record[target] = { file: pick.file, author: pick.author, licence: pick.licence, page: pick.page };
      fs.writeFileSync(RECORD, JSON.stringify(record, null, 1) + '\n');
      console.log(`saved ${target}`);
    } catch (err) {
      missing.push(`${country} ${e.path}: ${err.message}`);
    }
  }
}
console.log(`\nStill without a photo (${missing.length}):\n${missing.join('\n')}`);
