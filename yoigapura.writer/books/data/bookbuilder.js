#!/usr/bin/env node
/* bookbuilder.js — etalase + katalog + halaman "di balik layar" YoiGapura (turunan repobuilder.js) */
const fs = require('fs');
const path = require('path');

const DATA = __dirname;
const ROOT = path.join(DATA, '..', '..', '..');
const BOOKS = path.join(DATA, 'books');
const TEMPLATE = path.join(DATA, 'template.html');
const STORIES = path.join(DATA, '..', 'stories');

const TARGETS = [
  {
    name: 'home',
    file: path.join(ROOT, 'yoigapura.writer', 'index.html'),
    storyPrefix: 'books/stories/',
    limit: 3,
    group: false
  },
  {
    name: 'books',
    file: path.join(ROOT, 'yoigapura.writer', 'books', 'index.html'),
    storyPrefix: 'stories/',
    limit: null,
    group: true
  }
];

const OWN_KEYS = ['storyTagline', 'story', 'stats'];
const PROSE = ['title', 'shortDescription', 'description', 'storyTagline', 'info', 'features'];
const STATUS = { published: ['Terbit', 'active'], prerelease: ['Segera Terbit', 'passion'], draft: ['Draft', 'archived'] };
const HEADER = '# ===== YOIGAPURA — DI BALIK LAYAR =====';
const STANDALONE_GROUP = 'Buku lain';
const MARKER_RE = /(<!--\s*bookbuilder:start\s+books\s*-->)[\s\S]*?(<!--\s*bookbuilder:end\s+books\s*-->)/;

const log = (m, t = 'ℹ️') => console.log(`${t} ${m}`);
const fail = m => { throw new Error(m); };
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const read = f => fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '');
const lines = s => String(s || '').split('\n').map(x => x.trim()).filter(Boolean);
const list = s => !s ? [] : s.includes('\n') ? lines(s) : s.split(',').map(x => x.trim()).filter(Boolean);

const releaseMs = b => {
  const t = Date.parse(String(b.releaseDate || '').trim());
  return Number.isNaN(t) ? 0 : t;
};

const byReleaseDesc = (a, b) =>
  releaseMs(b) - releaseMs(a) ||
  (+b.volume || 0) - (+a.volume || 0) ||
  a.title.localeCompare(b.title);

const byReadingOrder = (a, b) =>
  (+a.volume || 0) - (+b.volume || 0) ||
  releaseMs(a) - releaseMs(b) ||
  a.title.localeCompare(b.title);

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
  if (c.releaseDate && Number.isNaN(Date.parse(String(c.releaseDate).trim())))
    w.push(`releaseDate "${c.releaseDate}" tidak valid (gunakan format YYYY-MM-DD)`);
  const story = (c.story || '').trim();
  if (/^#{1,6}\s/m.test(story)) w.push('story pakai markdown, harus HTML');
  if (/<\/?(article|main|body|section|html)\b/i.test(story)) w.push('story mengandung tag wrapper');
  if (story.length > 200 && !/<p[\s>]/i.test(story)) w.push('story tanpa <p>');
  return { ...c, id, w, own, readUrl, story, status: STATUS[status] ? status : 'draft', title: c.title || id };
}

function loadBooks() {
  return files().map(f => normalize(parseConfig(read(path.join(BOOKS, f))), f.slice(0, -4)))
    .sort((a, b) => {
      const ga = a.series || '', gb = b.series || '';
      if (!!ga !== !!gb) return ga ? -1 : 1; // seri dulu, "Buku lain" di bawah
      return ga.localeCompare(gb) || byReadingOrder(a, b);
    });
}

const button = (href, icon, label, cls, ext) =>
  `<a class="button responsive ${cls}" href="${esc(href)}"${ext ? ' target="_blank" rel="noopener"' : ''}><i>${icon}</i><span>${label}</span></a>`;
const readButton = b => !b.readUrl ? '' :
  button(b.readUrl, 'menu_book', b.own ? 'Buka di website Allwaysever Books' : 'Baca buku', 'fill', true);
const cover = b => !b.cover ? '' :
  `<img class="cover-book" src="${esc(b.cover)}" alt="Sampul ${esc(b.title)}" loading="lazy">`;
const facts = b => [['Penulis', b.author], ['Seri', b.series && `${b.series}${b.volume ? ` (Vol. ${b.volume})` : ''}`],
  ['Rilis', b.releaseDate], ['Halaman', b.pages], ['Waktu baca', b.readingTime], ['Usia', b.ageGroup]].filter(x => x[1]);

function card(b, target) {
  const storyHref = `${target.storyPrefix}${b.id}.html`;
  return `<article class="card s12 m6 l4">
        <div class="padding">
        ${cover(b)}
        <h4>${esc(b.title)}</h4>
        <p>${esc(b.shortDescription)}</p>
        ${readButton(b)}
        ${b.story ? button(storyHref, 'auto_stories', 'Cerita di balik layar', 'border') : ''}
        </div>
      </article>`;
}

function renderShelf(books, target) {
  if (!target.group) {
    const sorted = [...books].sort(byReleaseDesc);
    const picked = target.limit ? sorted.slice(0, target.limit) : sorted;
    return {
      count: picked.length,
      html: `<div class="grid">
      ${picked.map(b => card(b, target)).join('\n      ')}
      </div>`
    };
  }

  const groups = new Map();
  for (const b of books) {
    const k = b.series || STANDALONE_GROUP;
    groups.set(k, [...(groups.get(k) || []), b]);
  }

  const entries = [...groups.entries()].map(([name, bs]) => {
    const sorted = name === STANDALONE_GROUP
      ? [...bs].sort(byReleaseDesc)
      : [...bs].sort(byReadingOrder);
    const newest = Math.max(...bs.map(releaseMs));
    return { name, books: sorted, newest };
  }).sort((a, b) => {
    if (a.name === STANDALONE_GROUP) return 1;
    if (b.name === STANDALONE_GROUP) return -1;
    return b.newest - a.newest || a.name.localeCompare(b.name);
  });

  const html = entries.map(({ name, books: bs }) => `<h4>${esc(name)}</h4>
      <div class="grid">
      ${bs.map(b => card(b, target)).join('\n      ')}
      </div>`).join('\n      ');

  return { count: books.length, html };
}

function renderSynopsis(raw) {
  const d = String(raw || '').trim();
  if (!d) return '';
  if (/<p[\s>]/i.test(d)) return `<h2>Sinopsis</h2>\n    ${d}`;
  const paras = d
    .split(/(?:<br\s*\/?>\s*){2,}|\r?\n\s*\r?\n/i)
    .map(p => p.trim())
    .filter(Boolean);
  return `<h2>Sinopsis</h2>\n    ${paras.map(p => `<p>${p}</p>`).join('\n    ')}`;
}

function story(tpl, b, prev, next) {
  const stats = b.stats ? lines(b.stats).map(l => l.split('|').map(x => x.trim()))
    : [[b.pages, 'halaman'], [b.readingTime, 'waktu baca']].filter(x => x[0]);
  const feats = list(b.features);
  const nav = (x, dir, icon) => x
    ? `<a class="proj-nav-item ${dir} button responsive small" href="./${esc(x.id)}.html"><span class="nav-direction"><i>${icon}</i></span><span class="nav-title">${esc(x.title)}</span></a>`
    : `<span class="proj-nav-item ${dir} disabled"><span class="nav-direction"><i>${icon}</i></span></span>`;
  const v = {
    title: esc(b.title), slug: esc(b.id), kicker: esc(b.info),
    tagline: esc(b.storyTagline),
    tagline_block: b.storyTagline ? `<p class="proj-tagline">${esc(b.storyTagline)}</p>` : '',
    summary: esc(b.storyTagline || b.shortDescription), cover: esc(b.cover), coverimg: cover(b),
    badges: [`<span class="status-badge status-${STATUS[b.status][1]}">${STATUS[b.status][0]}</span>`,
      ...list(b.tags).map(t => `<span class="chip">${esc(t)}</span>`)].join('\n      '),
    meta: facts(b).map(([k, x]) => `<div class="meta-item"><span class="meta-label">${k}</span><span class="meta-value">${esc(x)}</span></div>`).join('\n    '),
    links_block: readButton(b),
    features_block: feats.length ? `<ul>${feats.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '',
    story: b.story ? `<h2>Cerita di balik layar</h2>\n    ${b.story}` : '',
    description: renderSynopsis(b.description),
    stats_block: stats.length ? `<section class="proj-stats" aria-label="Statistik buku">${stats.map(([n, l]) => `<div class="stat"><strong>${esc(n)}</strong><span>${esc(l)}</span></div>`).join('')}</section>` : '',
    nav_block: prev || next ? `<nav class="proj-nav" aria-label="Navigasi buku">${nav(prev, 'prev', 'arrow_left')}${nav(next, 'next', 'arrow_right')}</nav>` : ''
  };
  return tpl.replace(/\{\{(\w+)\}\}/g, (m, k) => k in v ? v[k] : m);
}

function build() {
  const all = loadBooks();
  all.forEach(b => b.w.forEach(w => log(`[${b.id}] ${w}`, '⚠️')));
  const shown = all.filter(b => b.status !== 'draft');
  // PENTING: withStory diambil dari SEMUA buku non-draft (bukan top 3) agar cerita buku lama tidak terhapus
  const withStory = shown.filter(b => b.story);

  if (!fs.existsSync(TEMPLATE)) fail(`template tidak ditemukan: ${TEMPLATE}`);
  fs.mkdirSync(STORIES, { recursive: true });
  const tpl = read(TEMPLATE);
  withStory.forEach((b, i) => {
    fs.writeFileSync(path.join(STORIES, `${b.id}.html`), story(tpl, b, withStory[i - 1], withStory[i + 1]));
    log(`stories/${b.id}.html`);
  });
  for (const b of all) {
    const out = path.join(STORIES, `${b.id}.html`);
    if (!withStory.includes(b) && fs.existsSync(out)) {
      fs.unlinkSync(out);
      log(`hapus stories/${b.id}.html (draft / story kosong)`);
    }
  }

  for (const target of TARGETS) {
    const rel = path.relative(ROOT, target.file);
    if (!fs.existsSync(target.file)) {
      log(`[${target.name}] skip — file tidak ada: ${rel}`, '⚠️');
      continue;
    }
    const html = read(target.file);
    if (!MARKER_RE.test(html)) {
      log(`[${target.name}] skip — marker "books" tidak ada di ${rel}`, '⚠️');
      continue;
    }
    const { count, html: shelfHtml } = renderShelf(shown, target);
    fs.writeFileSync(target.file, html.replace(MARKER_RE, (m, a, z) => `${a}\n      ${shelfHtml}\n      ${z}`));
    log(`[${target.name}] ${count} buku → ${rel}`);
  }

  log(`Selesai: ${shown.length} buku aktif, ${withStory.length} halaman story`, '✅');
}

function watch() {
  let timer = null;
  const watchers = [];
  const tplName = path.basename(TEMPLATE);

  const runBuild = (reason) => {
    if (reason) log(`Perubahan terdeteksi (${reason}), rebuilding…`, '🔄');
    try { build(); }
    catch (e) { log(`Build gagal: ${e.message}`, '❌'); }
  };

  const schedule = (reason) => {
    clearTimeout(timer);
    timer = setTimeout(() => runBuild(reason), 200);
  };

  runBuild();

  if (fs.existsSync(BOOKS)) {
    const wBooks = fs.watch(BOOKS, (evt, filename) => {
      if (filename && (!filename.endsWith('.txt') || filename.startsWith('_') || filename.endsWith('-new.txt'))) return;
      schedule(filename ? `books/${filename}` : 'books/');
    });
    wBooks.on('error', e => log(`Watcher books error: ${e.message}`, '❌'));
    watchers.push(wBooks);
  } else {
    log(`Folder tidak ditemukan untuk watch: ${BOOKS}`, '⚠️');
  }

  // Pantau folder DATA (bukan file template langsung) agar tetap jalan saat editor melakukan atomic save
  const wData = fs.watch(DATA, (evt, filename) => {
    if (filename && filename !== tplName) return;
    schedule(tplName);
  });
  wData.on('error', e => log(`Watcher template error: ${e.message}`, '❌'));
  watchers.push(wData);

  log(`Watching books/*.txt & ${tplName} (Ctrl+C untuk berhenti)…`, '👀');
  process.on('SIGINT', () => {
    clearTimeout(timer);
    watchers.forEach(w => w.close());
    log('Watch dihentikan.', '👋');
    process.exit(0);
  });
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
  const all = loadBooks();
  const top3 = new Set(all.filter(b => b.status !== 'draft').sort(byReleaseDesc).slice(0, 3).map(b => b.id));
  for (const b of all) {
    const tags = [b.status, b.releaseDate || 'tanpa tanggal'];
    if (top3.has(b.id)) tags.push('top 3');
    if (b.story) tags.push('story✓');
    log(`[${b.id}] ${b.title} (${tags.join(', ')})`, '📕');
    b.w.forEach(w => log(`  ${w}`, '⚠️'));
  }
}

const cmds = {
  build, watch, newbook, fetch: scaffold, update, list: listCmd,
  help: () => console.log(`
node bookbuilder.js build          Render stories/*.html + update beranda & katalog
node bookbuilder.js watch          Build otomatis saat books/*.txt atau template.html berubah
node bookbuilder.js list           Tampilkan semua buku + status top 3 + warnings
node bookbuilder.js newbook <id>   Buat config buku baru dari _skeleton.txt
node bookbuilder.js fetch [id]     Tambahkan blok yoigapura ke config yang belum punya
node bookbuilder.js update [id]    Gabungkan file *-new.txt ke config utama

Target:
  yoigapura.writer/index.html        → top 3 rilis terbaru (datar)
  yoigapura.writer/books/index.html  → semua buku (per seri, "Buku lain" di bawah)
  yoigapura.writer/books/stories/*   → cerita di balik layar + sinopsis
`.trim()),
};
cmds['--help'] = cmds['-h'] = cmds.help;

const [cmd = 'help', arg] = process.argv.slice(2);
try { (cmds[cmd] || (() => fail(`perintah tidak dikenal: ${cmd}`)))(arg); }
catch (e) { log(e.message, '❌'); process.exit(1); }