// Photos for dishes, drinks, dress and heritage sites, from Wikimedia Commons.
// Only public domain, CC0, CC BY and CC BY-SA. One request at a time, on purpose.
//
//   node scripts/fetch-photos.mjs list [--missing]     what there is (or what has no photo)
//   node scripts/fetch-photos.mjs find wanted.json dir candidates and 330px previews into dir
//   node scripts/fetch-photos.mjs get picks.json       download the chosen files and wire them in
//
// wanted.json: [{ "country": "malta", "cat": "drinks", "name": "Bajtra", "q": ["bajtra liqueur"], "wiki": "Title" }]
// picks.json:  [{ "country": "malta", "cat": "drinks", "name": "Bajtra", "file": "File:….jpg" }]
// Look at every candidate before picking it. Needs ffmpeg. See README.md.

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = 'src/data/countries';
const COMMONS = 'https://commons.wikimedia.org/w/api.php';
const UA = 'atlas-photo-fetch/1.0 (educational atlas; occasional manual runs)';
const RECORD = 'scripts/photos.json';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let limited = 0;

async function request(url, pause) {
  for (let attempt = 0; attempt < 6; attempt++) {
    await sleep(pause);
    let res;
    try {
      res = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(60000) });
    } catch (e) {
      console.error(`  ${e.message}, retrying`);
      continue;
    }
    if (res.ok) return res;
    if (res.status !== 429 && res.status < 500) throw new Error(`HTTP ${res.status} ${url}`);
    if (res.status === 429) limited++;
    const wait = Number(res.headers.get('retry-after')) || 30 * 2 ** attempt;
    console.error(`  HTTP ${res.status}, waiting ${wait}s`);
    await sleep(wait * 1000);
  }
  throw new Error(`gave up on ${url}`);
}

async function api(base, params) {
  const url = `${base}?${new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', maxlag: '5', ...params })}`;
  for (let attempt = 0; ; attempt++) {
    const data = await (await request(url, 2000)).json();
    if (!data.error) return data;
    // A busy search or a lagging server answers 200 with an error inside
    if (attempt === 8) throw new Error(data.error.info);
    if (data.error.code === 'ratelimited') limited++;
    console.error(`  ${data.error.code}, waiting`);
    await sleep(Math.min(60000, 8000 * (attempt + 1)));
  }
}

const plain = (html = '') =>
  html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&amp;/g, '&').replace(/&#0?39;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const FREE = /^(public domain|pd\b.*|cc0( 1\.0)?|cc by(-sa)? [1-4]\.\d( [a-z]{2,3})?|cc by(-sa)? [1-4]\.\d migrated)$/i;

function describe(page) {
  const info = page.imageinfo?.[0];
  if (!info || !/jpeg|png|webp/.test(info.mime)) return null;
  const meta = info.extmetadata ?? {};
  const licence = plain(meta.LicenseShortName?.value);
  if (!FREE.test(licence)) return null;
  const author = plain(meta.Artist?.value).replace(/^User:/, '').slice(0, 60) || 'Unknown author';
  return {
    file: page.title, licence, author,
    page: info.descriptionurl, thumb: info.thumburl ?? info.url,
    width: info.width, height: info.height,
    about: plain(meta.ImageDescription?.value).slice(0, 160),
  };
}

const INFO = { prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata' };

async function infoFor(titles, width) {
  const found = new Map();
  for (let i = 0; i < titles.length; i += 50) {
    const batch = titles.slice(i, i + 50);
    const data = await api(COMMONS, { ...INFO, iiurlwidth: String(width), titles: batch.join('|') });
    const renamed = new Map((data.query.normalized ?? []).map((n) => [n.to, n.from]));
    for (const p of data.query.pages) found.set(renamed.get(p.title) ?? p.title, describe(p));
  }
  return found;
}

/** Lead image of each English Wikipedia article, 50 titles a call */
async function leadImages(titles) {
  const out = new Map();
  for (let i = 0; i < titles.length; i += 50) {
    const data = await api('https://en.wikipedia.org/w/api.php', {
      prop: 'pageimages', piprop: 'name', redirects: '1', titles: titles.slice(i, i + 50).join('|'),
    });
    const back = new Map();
    for (const m of [...(data.query.normalized ?? []), ...(data.query.redirects ?? [])]) back.set(m.to, back.get(m.from) ?? m.from);
    for (const p of data.query.pages) if (p.pageimage) out.set(back.get(p.title) ?? p.title, `File:${p.pageimage.replace(/_/g, ' ')}`);
  }
  return out;
}

export const slug = (name) =>
  name.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/ł/g, 'l').replace(/ø/g, 'o').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Every dish, drink, garment and heritage site, as the app loads them */
export async function items() {
  const { createServer } = await import('vite');
  const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' });
  const all = [];
  try {
    for (const country of fs.readdirSync(ROOT).sort()) {
      if (!fs.existsSync(`${ROOT}/${country}/culture.ts`)) continue;
      const { culture } = await server.ssrLoadModule(`/${ROOT}/${country}/culture.ts`);
      const add = (cat, list = []) =>
        list.forEach((x) => all.push({ country, cat, name: x.name, image: x.image?.replace(/^\//, ''), credit: x.imageCredit, frame: x.frame }));
      add('dishes', culture.gastronomy.dishes);
      add('drinks', culture.gastronomy.drinks);
      add('dress', Array.isArray(culture.dress) ? culture.dress : culture.dress?.items);
      add('heritage', culture.heritage?.sites);
    }
  } finally {
    await server.close();
  }
  return all;
}

async function find(wantedFile, dir) {
  const wanted = JSON.parse(fs.readFileSync(wantedFile, 'utf8'));
  fs.mkdirSync(dir, { recursive: true });
  const out = `${dir}/candidates.json`;
  const done = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : {};
  const leads = await leadImages(wanted.filter((w) => w.wiki).map((w) => w.wiki));
  const leadInfo = await infoFor([...new Set(leads.values())], 330);
  for (const w of wanted) {
    const key = `${w.country}-${w.cat}-${slug(w.name)}`;
    if (done[key]) continue;
    let failed = false;
    const found = new Map();
    const lead = leadInfo.get(leads.get(w.wiki));
    if (lead) found.set(lead.file, lead);
    for (const q of w.q ?? [w.name]) {
      // "Category:Name" reads a Commons category, anything else is a search
      const from = q.startsWith('Category:')
        ? { generator: 'categorymembers', gcmtitle: q, gcmtype: 'file', gcmlimit: '30' }
        : { generator: 'search', gsrnamespace: '6', gsrlimit: '15', gsrsearch: `${q} filetype:bitmap` };
      let data;
      try {
        data = await api(COMMONS, { ...INFO, iiurlwidth: '330', ...from });
      } catch (e) {
        console.error(`  ${key}: ${e.message}`);
        failed = true;
        continue;
      }
      const pages = (data.query?.pages ?? []).sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
      for (const c of pages.map(describe).filter((c) => c && c.width >= 500 && c.height >= 500).slice(0, w.per ?? 4)) found.set(c.file, c);
    }
    const list = [...found.values()].slice(0, w.max ?? 7);
    for (const [i, c] of list.entries()) {
      c.preview = `${dir}/${key}-${i}.jpg`;
      const res = await request(c.thumb, 4000);
      fs.writeFileSync(c.preview, Buffer.from(await res.arrayBuffer()));
    }
    // Nothing found: left out of the record, so a rerun with other queries tries again
    if (!list.length) continue;
    done[key] = { ...w, list };
    fs.writeFileSync(out, JSON.stringify(done, null, 1));
    console.log(`${key}: ${list.length}`);
  }
}

const quote = (s) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
const camel = (s) => s.replace(/-(\w)/g, (_, c) => c.toUpperCase());

/** The `{ … }` in `source` that holds `name: '<name>'` */
function objectOf(source, name) {
  const names = [quote(name), JSON.stringify(name), `'${name}'`];
  let at = -1;
  for (const n of names) if ((at = source.indexOf(`name: ${n}`)) >= 0) break;
  if (at < 0) throw new Error(`no entry named ${name}`);
  const start = source.lastIndexOf('{', at);
  let depth = 0, inside = '';
  for (let i = start; i < source.length; i++) {
    const c = source[i];
    if (inside) { if (c === '\\') i++; else if (c === inside) inside = ''; }
    else if (c === "'" || c === '"' || c === '`') inside = c;
    else if (c === '{') depth++;
    else if (c === '}' && --depth === 0) return [start, i + 1];
  }
  throw new Error(`unclosed entry ${name}`);
}

const setField = (body, field, value) => {
  const re = new RegExp(`(\\b${field}:\\s*)((?:commons\\()?(?:'(?:\\\\.|[^'\\\\])*'|"(?:\\\\.|[^"\\\\])*")\\)?)`);
  if (re.test(body)) return body.replace(re, (_, k) => k + quote(value));
  return body.replace(/,?(\s*)\}$/, (_, space) => `, ${field}: ${quote(value)}${space}}`);
};

function wire(item, saved, pick) {
  // Some countries keep their dishes or drinks in food.ts rather than culture.ts
  const names = item.cat === 'dress' || item.cat === 'heritage' ? [item.cat] : ['culture', 'food'];
  const files = names.map((n) => `${ROOT}/${item.country}/${n}.ts`).filter((f) => fs.existsSync(f));
  const file = files.find((f) => fs.readFileSync(f, 'utf8').includes(`name: ${quote(item.name)}`)) ?? files[0];
  let source = fs.readFileSync(file, 'utf8');
  let [from, to] = objectOf(source, item.name);
  let body = source.slice(from, to);
  body = setField(body, 'imageCredit', `${pick.author}, ${pick.licence}`);
  if (item.cat === 'dress' || item.cat === 'heritage') body = setField(body, 'imagePage', pick.page);
  if (!item.image) {
    const prefix = { dishes: 'dish', drinks: 'drink', dress: 'dress', heritage: 'site' }[item.cat];
    const variable = camel(`${prefix}-${slug(item.name)}`);
    body = body.replace(/,?(\s*)\}$/, (_, space) => `, image: ${variable}${space}}`);
    source = source.slice(0, from) + body + source.slice(to);
    const lines = source.split('\n');
    const last = lines.findLastIndex((l) => l.startsWith('import '));
    const note = item.cat === 'drinks' && !source.includes('// Drink photos') ? ['// Drink photos: Wikimedia Commons, credited in each drink'] : [];
    lines.splice(last + 1, 0, ...note, `import ${variable} from './${saved}';`);
    source = lines.join('\n');
  } else {
    source = source.slice(0, from) + body + source.slice(to);
  }
  fs.writeFileSync(file, source);
}

async function get(picksFile) {
  const picks = JSON.parse(fs.readFileSync(picksFile, 'utf8'));
  const known = await items();
  const info = await infoFor([...new Set(picks.map((p) => p.file))], 960);
  const record = fs.existsSync(RECORD) ? JSON.parse(fs.readFileSync(RECORD, 'utf8')) : {};
  for (const p of picks) {
    const item = known.find((i) => i.country === p.country && i.cat === p.cat && i.name === p.name);
    const chosen = info.get(p.file);
    if (!item || !chosen) {
      console.error(`SKIPPED ${p.country} ${p.name}: ${item ? 'file missing or not freely licensed' : 'no such entry'}`);
      continue;
    }
    // A replacement keeps its file name, so only the credit changes in the source
    const target = item.image?.endsWith('.jpg') ? item.image : `${ROOT}/${p.country}/${p.cat}/${slug(p.name)}.jpg`;
    if (record[target]?.file === chosen.file && fs.existsSync(target)) continue;
    const res = await request(chosen.thumb, 5000);
    const tmp = `${target}.tmp`;
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(tmp, Buffer.from(await res.arrayBuffer()));
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', tmp, '-vf',
      "scale=w='min(900,iw)':h='min(1200,ih)':force_original_aspect_ratio=decrease,format=yuvj420p",
      '-frames:v', '1', '-q:v', '4', '-map_metadata', '-1', '-f', 'mjpeg', target]);
    fs.rmSync(tmp);
    const relative = `${p.cat}/${path.basename(target)}`;
    wire(item, relative, chosen);
    record[target] = { file: chosen.file, author: chosen.author, licence: chosen.licence, page: chosen.page };
    fs.writeFileSync(RECORD, JSON.stringify(record, null, 1) + '\n');
    console.log(`saved ${target}`);
  }
}

const [command, ...args] = process.argv.slice(2);
if (command === 'list') {
  const all = await items();
  console.log(JSON.stringify(args.includes('--missing') ? all.filter((i) => !i.image) : all, null, 1));
} else if (command === 'find') await find(...args);
else if (command === 'get') await get(...args);
else console.log('usage: list [--missing] | find wanted.json dir | get picks.json');
if (command === 'find' || command === 'get') console.log(`rate limited ${limited} time(s)`);
