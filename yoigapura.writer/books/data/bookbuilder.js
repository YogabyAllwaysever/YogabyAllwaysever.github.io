#!/usr/bin/env node
/* bookbuilder.js — etalase + halaman "di balik layar" YoiGapura (turunan repobuilder.js) */
const fs = require('fs');
const path = require('path');

const DATA = __dirname;
const ROOT = path.join(DATA, '..', '..', '..');
const BOOKS = path.join(DATA, 'books');
const TEMPLATE = path.join(DATA, 'template.html');
const STORIES = path.join(DATA, '..', 'stories');
const INDEX = path.join(ROOT, 'yoigapura.writer', 'index.html');
const OWN_KEYS = ['storyTagline', 'story', 'stats'];
const PROSE = ['title', 'shortDescription', 'description', 'storyTagline', 'info', 'features'];
const STATUS = { published: ['Terbit', 'active'], prerelease: ['Segera Terbit', 'passion'], draft: ['Draft', 'archived'] };
const HEADER = '# ===== YOIGAPURA — DI BALIK LAYAR =====';

const log = (m, t = 'ℹ️') => console.log(`${t} ${m}`);
const fail = m => { throw new Error(m); };
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const read = f => fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '');
const lines = s => String(s || '').split('\n').map(x => x.trim()).filter(Boolean);
const list = s => !s ? [] : s.includes('\n') ? lines(s) : s.split(',').map(x => x.trim()).filter(Boolean);

function clean(key, v) {
  if (v.length > 1 && /^(".*"|'.*')$/.test(v)) return v.slice(1, -1);
  if (PROSE.includes(key)) return v;
  if (v.startsWith('#')) return '';            // fix: komentar bocor jadi value
  return v.split(' #')[0].trim();
}

function parseConfig(content) {
  const L = content.split(/\r?\n/), c = {};
  for (let i = 0; i < L.length; i++) {
    const t = L[i].trim();
    if (!t || t.startsWith('#')) continue;
    const sep = L[i].search(/[:=]/);
    if (sep === -1) continue;
    const key = L[i].slice(0, sep).trim(), v = L[i].slice(sep + 1).trim();
    if (v !== '---') { c[key] = clean(key, v); continue; }
    const end = L.indexOf('---', i + 1);
    if (end === -1) fail(`fence "${key}: ---" tidak ditutup`);
    c[key] = L.slice(i + 1, end).join('\n');
    i = end;
  }
  return c;
}

const files = () => fs.readdirSync(BOOKS).filter(f => f.endsWith('.txt') && !f.startsWith('_') && !f.endsWith('-new.txt'));
const bookFile = id => path.join(BOOKS, `${id}.txt`);

function normalize(c, id) {
  const w = [], status = (c.status || 'draft').toLowerCase();
  const own = (c.publisher || '').trim().toLowerCase() === 'allwaysever books';
  const readUrl = own ? `https://allwayseverbooks.netlify.app/bookdetail/${id}` : (c.link || '').trim();
  if (c.id !== id) w.push(`id "${c.id || ''}" beda dengan nama file`);
  if (!STATUS[status]) w.push(`status "${status}" tidak dikenal, dianggap draft`);
  if (!readUrl) w.push('tidak ada link baca, tombol disembunyikan');
  if (!c.cover) w.push('cover kosong');
  const story = (c.story || '').trim();
  if (/^#{1,6}\s/m.test(story)) w.push('story pakai markdown, harus HTML');
  if (/<\/?(article|main|body|section|html)\b/i.test(story)) w.push('story mengandung tag wrapper');
  if (story.length > 200 && !/<p[\s>]/i.test(story)) w.push('story tanpa <p>');
  return { ...c, id, w, own, readUrl, story, status: STATUS[status] ? status : 'draft', title: c.title || id };
}

function loadBooks() {
  return files().map(f => normalize(parseConfig(read(path.join(BOOKS, f))), f.slice(0, -4)))
    .sort((a, b) => (a.series || a.title).localeCompare(b.series || b.title) || (+a.volume || 0) - (+b.volume || 0));
}

const button = (href, icon, label, cls, ext) =>
  `<a class="button responsive ${cls}" href="${esc(href)}"${ext ? ' target="_blank" rel="noopener"' : ''}><i>${icon}</i><span>${label}</span></a>`;
const readButton = b => !b.readUrl ? '' :
  button(b.readUrl, 'menu_book', b.own ? 'Buka di website Allwaysever Books' : 'Baca buku', 'fill', true);
const cover = b => !b.cover ? '' :
  `<img class="book-cover" src="${esc(b.cover)}" alt="Sampul ${esc(b.title)}" loading="lazy">`;
const facts = b => [['Penulis', b.author], ['Seri', b.series && `${b.series}${b.volume ? ` (Vol. ${b.volume})` : ''}`],
  ['Rilis', b.releaseDate], ['Halaman', b.pages], ['Waktu baca', b.readingTime], ['Usia', b.ageGroup]].filter(x => x[1]);

function card(b) {
  const meta = [['Genre', b.tags], ['Status', STATUS[b.status][0]], ['Rilis', b.releaseDate], ['Halaman', b.pages], ['Waktu baca', b.readingTime]]
    .filter(x => x[1]).map(([k, v]) => `<li>${k}: ${esc(v)}</li>`).join('');
  return `<article class="card s12 m6 l4">
        <div class="padding">
        ${cover(b)}
        <h4>${esc(b.title)}</h4>
        <p>${esc(b.shortDescription)}</p>
        ${readButton(b)}
        ${b.story ? button(`books/stories/${b.id}.html`, 'auto_stories', 'Cerita di balik layar', 'border') : ''}
        </div>
      </article>`;
}

function shelf(books) {
  const groups = new Map();
  for (const b of books) {
    const k = b.series || 'Buku lain';
    groups.set(k, [...(groups.get(k) || []), b]);
  }
  return [...groups].map(([name, bs]) => `<h4>${esc(name)}</h4>
      <div class="grid">
      ${bs.map(card).join('\n      ')}
      </div>`).join('\n      ');
}

function story(tpl, b, prev, next) {
  const stats = b.stats ? lines(b.stats).map(l => l.split('|').map(x => x.trim()))
    : [[b.pages, 'halaman'], [b.readingTime, 'waktu baca']].filter(x => x[0]);
  const nav = (x, dir, icon) => x
    ? `<a class="proj-nav-item ${dir} button responsive small" href="./${esc(x.id)}.html"><span class="nav-direction"><i>${icon}</i></span><span class="nav-title">${esc(x.title)}</span></a>`
    : `<span class="proj-nav-item ${dir} disabled"><span class="nav-direction"><i>${icon}</i></span></span>`;
  const v = {
    title: esc(b.title), slug: esc(b.id), kicker: esc(b.info), tagline: esc(b.storyTagline),
    summary: esc(b.storyTagline || b.shortDescription), cover: esc(b.cover), coverimg: cover(b),
    badges: [`<span class="status-badge status-${STATUS[b.status][1]}">${STATUS[b.status][0]}</span>`,
      ...list(b.tags).map(t => `<span class="chip">${esc(t)}</span>`)].join('\n      '),
    meta: facts(b).map(([k, x]) => `<div class="meta-item"><span class="meta-label">${k}</span><span class="meta-value">${esc(x)}</span></div>`).join('\n    '),
    links_block: readButton(b),
    features: list(b.features).map(x => `<li>${esc(x)}</li>`).join(''),
    story: `<h2>Cerita di balik layar</h2>${b.story}`,
    description: `<h2>Sinopsis</h2>${b.description}` || '', 
    stats_block: stats.length ? `<section class="proj-stats" aria-label="Statistik buku">${stats.map(([n, l]) => `<div class="stat"><strong>${esc(n)}</strong><span>${esc(l)}</span></div>`).join('')}</section>` : '',
    nav_block: prev || next ? `<nav class="proj-nav" aria-label="Navigasi buku">${nav(prev, 'prev', 'arrow_left')}${nav(next, 'next', 'arrow_right')}</nav>` : ''
  };
  return tpl.replace(/\{\{(\w+)\}\}/g, (m, k) => k in v ? v[k] : m);
}

function build() {
  const all = loadBooks();
  all.forEach(b => b.w.forEach(w => log(`[${b.id}] ${w}`, '⚠️')));
  const shown = all.filter(b => b.status !== 'draft'), withStory = shown.filter(b => b.story);
  const re = /(<!-- bookbuilder:start books -->)[\s\S]*?(<!-- bookbuilder:end books -->)/;
  const html = read(INDEX);
  if (!re.test(html)) fail('marker "books" tidak ada di yoigapura/index.html');
  fs.mkdirSync(STORIES, { recursive: true });
  const tpl = read(TEMPLATE);
  withStory.forEach((b, i) => {
    fs.writeFileSync(path.join(STORIES, `${b.id}.html`), story(tpl, b, withStory[i - 1], withStory[i + 1]));
    log(`stories/${b.id}.html`);
  });
  for (const b of all) {
    const out = path.join(STORIES, `${b.id}.html`);
    if (!withStory.includes(b) && fs.existsSync(out)) { fs.unlinkSync(out); log(`hapus stories/${b.id}.html (draft / story kosong)`); }
  }
  fs.writeFileSync(INDEX, html.replace(re, (m, a, z) => `${a}\n      ${shelf(shown)}\n      ${z}`));
  log(`Selesai: ${shown.length} buku di etalase, ${withStory.length} halaman story`, '✅');
}

const checkId = id => /^[A-Za-z0-9]+$/.test(id || '') ? id : fail('id harus alfanumerik');
const block = c => [HEADER, `storyTagline: ${c.storyTagline || ''}`, 'story: ---', ...(c.story ? [c.story] : []), '---',
  ...(c.stats ? ['stats: ---', c.stats, '---'] : [])].join('\n') + '\n';

function newbook(id) {
  checkId(id);
  if (fs.existsSync(bookFile(id))) fail(`${id}.txt sudah ada`);
  fs.writeFileSync(bookFile(id), read(path.join(BOOKS, '_skeleton.txt')).replace(/^id:.*$/m, `id: ${id}`));
  log(`books/${id}.txt dibuat`, '✅');
}

function scaffold(id) {
  for (const f of id ? [`${checkId(id)}.txt`] : files()) {
    const file = path.join(BOOKS, f), raw = read(file), c = parseConfig(raw);
    const add = [];
    if (!('storyTagline' in c)) add.push('storyTagline: ');
    if (!('story' in c)) add.push('story: ---\n---');
    if (!add.length) continue;
    fs.writeFileSync(file, `${raw.trimEnd()}\n\n${HEADER}\n${add.join('\n')}\n`);
    log(`${f}: blok yoigapura ditambahkan`, '✅');
  }
}

/* buang key yoigapura dari file -new supaya tidak dobel */
function stripOwn(raw) {
  const out = [], L = raw.split(/\r?\n/);
  for (let i = 0; i < L.length; i++) {
    const m = L[i].match(/^\s*(\w+)\s*[:=]\s*(.*)$/);
    if (L[i].trim() === HEADER) continue;
    if (!m) { out.push(L[i]); continue; }
    const fenced = m[2].trim() === '---';
    const end = fenced ? L.indexOf('---', i + 1) : i;
    if (!OWN_KEYS.includes(m[1])) out.push(...L.slice(i, end + 1));
    i = end;
  }
  return out.join('\n').trimEnd() + '\n';
}

function updateOne(id) {
  const neu = path.join(BOOKS, `${id}-new.txt`), cur = bookFile(id);
  const raw = read(neu), n = parseConfig(raw);   // fence rusak = gagal di sini, tak ada yang ditimpa
  if (n.id !== id) fail(`id di -new "${n.id || ''}" bukan "${id}"`);
  if (!n.title) fail('title di -new kosong');
  const exists = fs.existsSync(cur);
  const old = exists ? parseConfig(read(cur)) : n;
  for (const k of new Set([...Object.keys(old), ...Object.keys(n)]))
    if (!OWN_KEYS.includes(k) && old[k] !== n[k]) log(`  ${k}: ${String(old[k] ?? '—').slice(0, 50)} → ${String(n[k] ?? '—').slice(0, 50)}`);
  if (exists) fs.copyFileSync(cur, `${cur}.bak`);
  fs.writeFileSync(cur, `${stripOwn(raw)}\n${block(old)}`);
  fs.unlinkSync(neu);
  log(`${id} diperbarui`, '✅');
}

function update(id) {
  const ids = id ? [checkId(id)] : fs.readdirSync(BOOKS).filter(f => f.endsWith('-new.txt') && !f.startsWith('_')).map(f => f.slice(0, -8));
  if (!ids.length) return log('tidak ada file *-new.txt');
  for (const x of ids) {
    try { updateOne(x); } catch (e) { log(`${x}: ${e.message}`, '❌'); process.exitCode = 1; }
  }
}

function listCmd() {
  for (const b of loadBooks()) {
    log(`[${b.id}] ${b.title} (${b.status}${b.story ? ', story✓' : ''})`, '📕');
    b.w.forEach(w => log(`  ${w}`, '⚠️'));
  }
}

const cmds = { build, newbook, fetch: scaffold, update, list: listCmd,
  help: () => console.log('node bookbuilder.js build | list | newbook <id> | fetch [id] | update [id]') };
const [cmd = 'help', arg] = process.argv.slice(2);
try { (cmds[cmd] || (() => fail(`perintah tidak dikenal: ${cmd}`)))(arg); }
catch (e) { log(e.message, '❌'); process.exit(1); }
