#!/usr/bin/env node
/**
 * repobuilder.js — Build project cards + story pages dari config .txt
 *
 * Perintah:
 *   node repobuilder.js build   → render stories/*.html + update 2 index.html
 *   node repobuilder.js list    → tampilkan semua proyek + warnings
 *   node repobuilder.js help    → bantuan
 *
 * Struktur asumsi:
 *   YogabyAllwaysever.github.io/
 *   ├── index.html                         ← marker: projects (top 3)
 *   ├── repositories/
 *   │   ├── index.html                     ← marker: projects (semua)
 *   │   ├── stories/<slug>.html            ← generated
 *   │   └── data/
 *   │       ├── repobuilder.js             ← file ini
 *   │       ├── template.html              ← master template
 *   │       └── repos/<slug>.txt           ← config proyek
 */

const fs = require('fs');
const path = require('path');

// ─── Paths ────────────────────────────────────────────────────────────────
const DATA_DIR    = __dirname;
const ROOT_DIR    = path.join(DATA_DIR, '..', '..');
const REPOS_DIR   = path.join(DATA_DIR, 'repos');
const TEMPLATE    = path.join(DATA_DIR, 'template.html');
const STORIES_DIR = path.join(ROOT_DIR, 'repositories', 'stories');

// ─── Targets ──────────────────────────────────────────────────────────────
const TARGETS = [
  {
    name: 'root',
    file: path.join(ROOT_DIR, 'index.html'),
    storyPrefix: 'repositories/stories/',
    limit: 3
  },
  {
    name: 'repositories',
    file: path.join(ROOT_DIR, 'repositories', 'index.html'),
    storyPrefix: 'stories/',
    limit: null
  }
];

// ─── Konstanta ────────────────────────────────────────────────────────────
const STATUS_LABEL = {
  active:   'Masih Dikembangkan',
  archived: 'Archived',
  passion:  'Passion Project',
  dead:     'Diarsipkan'
};

// ─── Utils ────────────────────────────────────────────────────────────────
function log(msg, type = 'info') {
  const icons = { info: 'ℹ️', success: '✅', warn: '⚠️', error: '❌' };
  console.log(`${icons[type] || ''} ${msg}`);
}
function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}
function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ─── Parser (key = value + --- fences + # komentar) ───────────────────────
function stripInlineComment(v) {
  if (!v) return '';
  if ((v.startsWith('"') && v.endsWith('"')) ||
      (v.startsWith("'") && v.endsWith("'"))) {
    return v.slice(1, -1);
  }
  const idx = v.indexOf(' #');
  if (idx !== -1) v = v.slice(0, idx).trim();
  return v;
}

function parseConfig(content) {
  const lines = content.split(/\r?\n/);
  const config = {};
  let i = 0;

  while (i < lines.length) {
    const raw = lines[i];
    const trimmed = raw.trim();

    if (!trimmed || trimmed.startsWith('#')) { i++; continue; }

    const eqIdx    = raw.indexOf('=');
    const colonIdx = raw.indexOf(':');
    let sepIdx = -1;
    if (eqIdx !== -1 && colonIdx !== -1) sepIdx = Math.min(eqIdx, colonIdx);
    else if (eqIdx !== -1) sepIdx = eqIdx;
    else if (colonIdx !== -1) sepIdx = colonIdx;
    if (sepIdx === -1) { i++; continue; }

    const key = raw.slice(0, sepIdx).trim();
    const value = raw.slice(sepIdx + 1).trim();

    if (value === '---') {
      const buf = [];
      i++;
      while (i < lines.length) {
        if (lines[i] === '---') { i++; break; }
        buf.push(lines[i]);
        i++;
      }
      config[key] = buf.join('\n');
      continue;
    }

    config[key] = stripInlineComment(value);
    i++;
  }
  return config;
}

// ─── Sub-parser untuk list ────────────────────────────────────────────────
function parseList(str) {
  if (!str) return [];
  if (str.includes('\n')) return str.split('\n').map(s => s.trim()).filter(Boolean);
  return str.split(',').map(s => s.trim()).filter(Boolean);
}
function parseLinks(str) {
  if (!str) return [];
  return str.split('\n').map(s => s.trim()).filter(Boolean).map(line => {
    const p = line.split('|').map(s => s.trim());
    return {
      label: p[0] || '',
      url:   p[1] || '',
      icon:  p[2] || '',
      style: p[3] || ''
    };
  });
}
function parseStats(str) {
  if (!str) return [];
  return str.split('\n').map(s => s.trim()).filter(Boolean).map(line => {
    const p = line.split('|').map(s => s.trim());
    return { num: p[0] || '', label: p[1] || '' };
  });
}

// ─── Normalize config → objek proyek + validation warnings ────────────────
function normalize(config, slug) {
  const warnings = [];
  const status = (config.status || 'active').toLowerCase();

  // hasprogress: hanya terima boolean; nilai lain → warning + fallback auto
  let hasprogress;
  if (config.hasprogress === undefined || config.hasprogress === '') {
    hasprogress = status === 'active' || status === 'passion';
  } else {
    const v = String(config.hasprogress).toLowerCase();
    if (v === 'true') hasprogress = true;
    else if (v === 'false') hasprogress = false;
    else {
      hasprogress = status === 'active' || status === 'passion';
      warnings.push(
        `hasprogress = "${config.hasprogress}" bukan boolean (true/false) — diabaikan, auto dari status`
      );
    }
  }

  const p = {
    slug,
    title:          config.title || slug,
    tagline:        config.tagline || '',
    taglineroot:    config.taglineroot || '',
    kategori:       config.kategori || '',
    status,
    statuslabel:    config.statuslabel || STATUS_LABEL[status] || status,
    sejak:          config.sejak || '',
    sejaklabel:     config.sejaklabel || 'Sejak',
    sejaklabelroot: config.sejaklabelroot || '',
    peran:          config.peran || '',
    lisensi:        config.lisensi || '',
    icon:           config.icon || '',
    iconalt:        config.iconalt || `Ikon ${config.title || slug}`,
    iconfallback:   config.iconfallback || 'rocket_launch',
    shape:          config.shape || 'very-sunny',
    shapecolor:     config.shapecolor || 'primary',
    hasprogress,
    order:          config.order !== undefined && config.order !== ''
                      ? parseInt(config.order, 10)
                      : null,
    stack:          parseList(config.stack || ''),
    links:          parseLinks(config.links || ''),
    linksroot:      config.linksroot ? parseLinks(config.linksroot) : null,
    stats:          parseStats(config.stats || ''),
    story:          config.story || '',
    bgimage:        config.bgimage || '/contents/images/background-index.jpg'
  };

  // ── Validations ─────────────────────────────────────────────────────────
  if (p.story && /^#{1,6}\s+/m.test(p.story)) {
    warnings.push(`story pakai "## heading" — story harus HTML mentah (<h2>...</h2>), bukan markdown`);
  }
  if (p.story && /<\/?(article|main|body|section|html)\b/i.test(p.story)) {
    warnings.push(`story mengandung tag wrapper (<article>/<main>/<body>/<section>) — bisa merusak layout`);
  }
  if (p.kategori && p.kategori.length > 30 && /\s/.test(p.kategori)) {
    const preview = p.kategori.slice(0, 28) + (p.kategori.length > 28 ? '…' : '');
    warnings.push(`kategori panjang ("${preview}", ${p.kategori.length} char) — mungkin ketuker dengan tagline?`);
  }
  if (p.story && !/<p[\s>]/i.test(p.story) && p.story.length > 200) {
    warnings.push(`story tidak ada tag <p> — paragraf mungkin tidak dapat styling`);
  }

  p._warnings = warnings;
  return p;
}

// ─── Render helpers ───────────────────────────────────────────────────────
function renderBadges(p) {
  const status = `<span class="status-badge status-${esc(p.status)}">${esc(p.statuslabel)}</span>`;
  const chips  = p.stack
    .map(s => `<span class="chip">${esc(s)}</span>`)
    .join('\n        ');
  return chips ? `${status}\n        ${chips}` : status;
}

function renderMeta(p) {
  const items = [];
  if (p.stack.length) items.push(['Stack', p.stack.join(', ')]);
  items.push(['Status', p.statuslabel]);
  if (p.sejak)   items.push([p.sejaklabel, p.sejak]);
  if (p.peran)   items.push(['Peran', p.peran]);
  if (p.lisensi) items.push(['Lisensi', p.lisensi]);

  return items.map(([label, value]) => `
      <div class="meta-item">
        <span class="meta-label">${esc(label)}</span>
        <span class="meta-value">${esc(value)}</span>
      </div>`).join('');
}

function renderLinks(links, size = 'small') {
  if (!links || !links.length) return '';
  const btns = links.map(l => {
    const cls  = `button ${size}${l.style ? ' ' + l.style : ''}`;
    const icon = l.icon ? `<i>${esc(l.icon)}</i>` : '';
    return `<a class="${cls}" href="${esc(l.url)}" target="_blank" rel="noopener">${icon}<span>${esc(l.label)}</span></a>`;
  }).join('\n        ');
  return `<nav class="wrap">
        ${btns}
      </nav>`;
}

function renderStats(stats) {
  if (!stats.length) return '';
  const items = stats.map(s => `
      <div class="stat">
        <strong>${esc(s.num)}</strong>
        <span>${esc(s.label)}</span>
      </div>`).join('');
  return `<section class="proj-stats" aria-label="Statistik proyek">${items}
    </section>`;
}

function renderNav(prev, next) {
  const prevHtml = prev
    ? `<a class="proj-nav-item prev button responsive small" href="./${esc(prev.slug)}.html">
        <span class="nav-direction"><i>arrow_left</i></span>
        <span class="nav-title">${esc(prev.title)}</span>
      </a>`
    : `<span class="proj-nav-item prev disabled">
        <span class="nav-direction"><i>arrow_left</i></span>
        <span class="nav-title">—</span>
      </span>`;

  const nextHtml = next
    ? `<a class="proj-nav-item next button responsive small" href="./${esc(next.slug)}.html">
        <span class="nav-direction"><i>arrow_right</i></span>
        <span class="nav-title">${esc(next.title)}</span>
      </a>`
    : `<span class="proj-nav-item next disabled">
        <span class="nav-direction"><i>arrow_right</i></span>
        <span class="nav-title">—</span>
      </span>`;

  return `<nav class="proj-nav" aria-label="Navigasi proyek">
      ${prevHtml}
      ${nextHtml}
    </nav>`;
}

// ─── Render halaman cerita ────────────────────────────────────────────────
function renderStory(template, p, prev, next) {
  const replacements = {
    title:       esc(p.title),
    slug:        esc(p.slug),
    kategori:    esc(p.kategori),
    tagline:     esc(p.tagline),
    badges:      renderBadges(p),
    meta:        renderMeta(p),
    links_block: renderLinks(p.links, 'responsive'),
    story:       p.story,
    stats_block: renderStats(p.stats),
    nav_block:   renderNav(prev, next),
    bgimage:     esc(p.bgimage)
  };

  let html = template;
  for (const [k, v] of Object.entries(replacements)) {
    html = html.replace(new RegExp(`\\{\\{${k}\\}\\}`, 'g'), () => v);
  }
  return html;
}

// ─── Render kartu (untuk index.html, target-aware) ────────────────────────
function renderCard(p, target) {
  const isRoot      = target.name === 'root';
  const tagline     = (isRoot && p.taglineroot)     ? p.taglineroot     : p.tagline;
  const sejaklabel  = (isRoot && p.sejaklabelroot)  ? p.sejaklabelroot  : p.sejaklabel;
  const links       = (isRoot && p.linksroot)       ? p.linksroot       : p.links;

  const iconHtml = p.icon
    ? `<i class="large" data-icon>${esc(p.iconfallback)}<img src="${esc(p.icon)}" alt="${esc(p.iconalt)}"></i>`
    : `<i class="large">${esc(p.iconfallback)}</i>`;
  const shapeHtml = `<div class="shape ${esc(p.shape)} large ${esc(p.shapecolor)}">${iconHtml}</div>`;

  const listItems = [];
  if (p.stack.length) listItems.push(`<li>Stacks: ${esc(p.stack.join(', '))}</li>`);
  listItems.push(`<li>Status: ${esc(p.statuslabel)}</li>`);
  if (p.sejak) listItems.push(`<li>${esc(sejaklabel)}: ${esc(p.sejak)}</li>`);
  if (p.peran) listItems.push(`<li>Peran: ${esc(p.peran)}</li>`);

  const progress  = p.hasprogress ? '<progress class="wavy"></progress>' : '';
  const storyHref = target.storyPrefix + p.slug + '.html';
  const storyBtn  = `<a class="button responsive fill" href="${esc(storyHref)}"><i>auto_stories</i><span>Baca cerita lengkap</span></a>`;
  const linksHtml = renderLinks(links, 'small');

  return `<article class="card s12 m6 l4">
        ${shapeHtml}
        <h5>${esc(p.title)}</h5>
        <p>${esc(tagline)}</p>
        <ul>
          ${listItems.join('\n          ')}
        </ul>
        ${progress}
        ${storyBtn}
        ${linksHtml}
      </article>`;
}

// ─── Load & sort ──────────────────────────────────────────────────────────
function loadProjects() {
  ensureDir(REPOS_DIR);
  const files = fs.readdirSync(REPOS_DIR)
    .filter(f => f.endsWith('.txt'))
    .filter(f => !f.startsWith('_'));

  const projects = files.map(file => {
    const slug = path.basename(file, '.txt');
    const content = fs.readFileSync(path.join(REPOS_DIR, file), 'utf8');
    return normalize(parseConfig(content), slug);
  });

  projects.sort((a, b) => {
    const ao = a.order == null ? 9999 : a.order;
    const bo = b.order == null ? 9999 : b.order;
    if (ao !== bo) return ao - bo;
    return String(a.title).localeCompare(String(b.title));
  });

  return projects;
}

function logWarnings(projects) {
  let n = 0;
  for (const p of projects) {
    for (const w of (p._warnings || [])) {
      log(`[${p.slug}] ${w}`, 'warn');
      n++;
    }
  }
  return n;
}

// ─── Replace marker di file target ────────────────────────────────────────
function replaceMarker(html, cards) {
  const re = /<!--\s*repobuilder:start\s+projects\s*-->[\s\S]*?<!--\s*repobuilder:end\s+projects\s*-->/;
  if (!re.test(html)) return null;
  const replacement = `<!-- repobuilder:start projects -->\n      ${cards}\n      <!-- repobuilder:end projects -->`;
  return html.replace(re, replacement);
}

// ─── Commands ─────────────────────────────────────────────────────────────
function cmdBuild() {
  ensureDir(STORIES_DIR);

  if (!fs.existsSync(TEMPLATE)) {
    log(`Template tidak ditemukan: ${TEMPLATE}`, 'error');
    process.exit(1);
  }

  const projects = loadProjects();
  if (!projects.length) {
    log('Tidak ada config di repos/. Buat dulu file .txt.', 'warn');
    return;
  }

  // Validasi dulu — biar user tahu sebelum build
  const warnCount = logWarnings(projects);
  if (warnCount > 0) log(`${warnCount} warning — cek config di atas`, 'warn');

  // 1. Render stories
  const template = fs.readFileSync(TEMPLATE, 'utf8');
  projects.forEach((p, idx) => {
    const prev = idx > 0 ? projects[idx - 1] : null;
    const next = idx < projects.length - 1 ? projects[idx + 1] : null;
    const html = renderStory(template, p, prev, next);
    fs.writeFileSync(path.join(STORIES_DIR, `${p.slug}.html`), html, 'utf8');
    log(`stories/${p.slug}.html`, 'info');
  });

  // 2. Update index files (targets)
  for (const target of TARGETS) {
    if (!fs.existsSync(target.file)) {
      log(`[${target.name}] skip — file tidak ada: ${target.file}`, 'warn');
      continue;
    }

    const projectsForTarget = target.limit
      ? projects.slice(0, target.limit)
      : projects;

    const orig = fs.readFileSync(target.file, 'utf8');
    const cards = projectsForTarget.map(p => renderCard(p, target)).join('\n\n      ');
    const updated = replaceMarker(orig, cards);

    if (updated === null) {
      log(`[${target.name}] skip — marker "projects" tidak ditemukan di ${target.file}`, 'warn');
      continue;
    }

    fs.writeFileSync(target.file, updated, 'utf8');
    log(`[${target.name}] ${projectsForTarget.length} kartu → ${path.relative(ROOT_DIR, target.file)}`, 'info');
  }

  log(`Build selesai: ${projects.length} proyek${warnCount ? `, ${warnCount} warning` : ''}.`, 'success');
}

function cmdList() {
  const projects = loadProjects();
  if (!projects.length) { log('Belum ada proyek.', 'warn'); return; }

  console.log(`\n📦 ${projects.length} proyek:\n`);
  projects.forEach((p, i) => {
    const marks = [];
    if (p.order != null) marks.push(`order=${p.order}`);
    marks.push(`status=${p.status}`);
    if (p.hasprogress) marks.push('progress✓');
    if (p.taglineroot) marks.push('taglineroot✓');
    if (p.linksroot)   marks.push('linksroot✓');
    console.log(`  ${String(i + 1).padStart(2)}. [${p.slug.padEnd(20)}] ${p.title}  (${marks.join(', ')})`);
  });
  console.log('');

  const warnCount = logWarnings(projects);
  if (warnCount === 0) console.log('✅ Tidak ada warning.\n');
}

function cmdHelp() {
  console.log(`
📦 repobuilder.js — Build project cards + story pages

Perintah:
  node repobuilder.js build     Render stories/*.html + update semua index.html
  node repobuilder.js list      Tampilkan semua proyek + warnings
  node repobuilder.js help      Bantuan

Target (auto-detected):
  index.html                → top 3 proyek (by order)
  repositories/index.html   → semua proyek
  repositories/stories/*    → cerita lengkap per proyek

Marker wajib di tiap index.html (dalam <div class="grid">):
  <!-- repobuilder:start projects -->
  <!-- repobuilder:end projects -->

Field opsional override khusus root:
  taglineroot      → tagline versi root
  sejaklabelroot   → label "Sejak" versi root (mis. "Dari tahun")
  linksroot        → tombol-tombol versi root

Validasi otomatis (warning, bukan error):
  · hasprogress bukan boolean (true/false)
  · story mengandung "## heading" (story = HTML mentah)
  · story mengandung <article>/<main>/<body>/<section>
  · kategori terlalu panjang (mungkin ketuker dengan tagline)
  · story tidak ada <p> padahal panjang
`);
}

// ─── Main ─────────────────────────────────────────────────────────────────
function main() {
  const cmd = process.argv[2] || 'help';
  switch (cmd) {
    case 'build': cmdBuild(); break;
    case 'list':  cmdList();  break;
    case 'help':
    case '--help':
    case '-h':    cmdHelp();  break;
    default:
      log(`Perintah tidak dikenal: ${cmd}`, 'error');
      cmdHelp();
      process.exit(1);
  }
}

main();