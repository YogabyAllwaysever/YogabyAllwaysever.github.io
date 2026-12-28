# Design System & Development Guide

Dokumentasi ini untuk AI Coding yang bakal nambah halaman baru ke proyek ini. Baca dulu biar konsisten sama style yang udah ada.

## 1. Overview & Tech Stack

- **UI Framework**: BeerCSS (offline, udah di-include di `/assets/beercss/beer.min.css`)
- **JavaScript**: Vanilla JS, no framework
- **Icons**: Material Symbols (format: `<i>icon_name</i>`)
- **Theme**: Dark/light mode auto-detect dari sistem
- **File Structure** (Terakhir diupdate 2026/12/21 5:27 PM):
```
YogabyAllwaysever.github.io
├── 404.html
├── LICENSE
├── assets
│   ├── DESIGN.md
│   ├── beercss
│   │   ├── arch.svg
│   │   ├── arrow.svg
│   │   ├── beer.css
│   │   ├── beer.custom-element.js
│   │   ├── beer.custom-element.min.js
│   │   ├── beer.js
│   │   ├── beer.loader.js
│   │   ├── beer.loader.min.js
│   │   ├── beer.min.css
│   │   ├── beer.min.js
│   │   ├── beer.scoped.css
│   │   ├── beer.scoped.min.css
│   │   ├── boom.svg
│   │   ├── bun.svg
│   │   ├── burst.svg
│   │   ├── circle.svg
│   │   ├── clamshell.svg
│   │   ├── diamond.svg
│   │   ├── elements
│   │   │   ├── all.css
│   │   │   ├── all.min.css
│   │   │   ├── all.scoped.css
│   │   │   ├── all.scoped.min.css
│   │   │   ├── badge.css
│   │   │   ├── badge.min.css
│   │   │   ├── badge.scoped.css
│   │   │   ├── badge.scoped.min.css
│   │   │   ├── bar.css
│   │   │   ├── bar.min.css
│   │   │   ├── bar.scoped.css
│   │   │   ├── bar.scoped.min.css
│   │   │   ├── button.css
│   │   │   ├── button.min.css
│   │   │   ├── button.scoped.css
│   │   │   ├── button.scoped.min.css
│   │   │   ├── card.css
│   │   │   ├── card.min.css
│   │   │   ├── card.scoped.css
│   │   │   ├── card.scoped.min.css
│   │   │   ├── chip.css
│   │   │   ├── chip.min.css
│   │   │   ├── chip.scoped.css
│   │   │   ├── chip.scoped.min.css
│   │   │   ├── dialog.css
│   │   │   ├── dialog.js
│   │   │   ├── dialog.min.css
│   │   │   ├── dialog.min.js
│   │   │   ├── dialog.scoped.css
│   │   │   ├── dialog.scoped.min.css
│   │   │   ├── divider.css
│   │   │   ├── divider.min.css
│   │   │   ├── divider.scoped.css
│   │   │   ├── divider.scoped.min.css
│   │   │   ├── expansion.css
│   │   │   ├── expansion.min.css
│   │   │   ├── expansion.scoped.css
│   │   │   ├── expansion.scoped.min.css
│   │   │   ├── field.css
│   │   │   ├── field.js
│   │   │   ├── field.min.css
│   │   │   ├── field.min.js
│   │   │   ├── field.scoped.css
│   │   │   ├── field.scoped.min.css
│   │   │   ├── grid.css
│   │   │   ├── grid.min.css
│   │   │   ├── grid.scoped.css
│   │   │   ├── grid.scoped.min.css
│   │   │   ├── icon.css
│   │   │   ├── icon.min.css
│   │   │   ├── icon.scoped.css
│   │   │   ├── icon.scoped.min.css
│   │   │   ├── layout.css
│   │   │   ├── layout.min.css
│   │   │   ├── layout.scoped.css
│   │   │   ├── layout.scoped.min.css
│   │   │   ├── list.css
│   │   │   ├── list.min.css
│   │   │   ├── list.scoped.css
│   │   │   ├── list.scoped.min.css
│   │   │   ├── mainLayout.css
│   │   │   ├── mainLayout.min.css
│   │   │   ├── mainLayout.scoped.css
│   │   │   ├── mainLayout.scoped.min.css
│   │   │   ├── media.css
│   │   │   ├── media.min.css
│   │   │   ├── media.scoped.css
│   │   │   ├── media.scoped.min.css
│   │   │   ├── menu.css
│   │   │   ├── menu.js
│   │   │   ├── menu.min.css
│   │   │   ├── menu.min.js
│   │   │   ├── menu.scoped.css
│   │   │   ├── menu.scoped.min.css
│   │   │   ├── navigation.css
│   │   │   ├── navigation.min.css
│   │   │   ├── navigation.scoped.css
│   │   │   ├── navigation.scoped.min.css
│   │   │   ├── overlay.css
│   │   │   ├── overlay.min.css
│   │   │   ├── overlay.scoped.css
│   │   │   ├── overlay.scoped.min.css
│   │   │   ├── page.css
│   │   │   ├── page.js
│   │   │   ├── page.min.css
│   │   │   ├── page.min.js
│   │   │   ├── page.scoped.css
│   │   │   ├── page.scoped.min.css
│   │   │   ├── progress.css
│   │   │   ├── progress.js
│   │   │   ├── progress.min.css
│   │   │   ├── progress.min.js
│   │   │   ├── progress.scoped.css
│   │   │   ├── progress.scoped.min.css
│   │   │   ├── selection.css
│   │   │   ├── selection.min.css
│   │   │   ├── selection.scoped.css
│   │   │   ├── selection.scoped.min.css
│   │   │   ├── shape.css
│   │   │   ├── shape.min.css
│   │   │   ├── shape.scoped.css
│   │   │   ├── shape.scoped.min.css
│   │   │   ├── slider.css
│   │   │   ├── slider.js
│   │   │   ├── slider.min.css
│   │   │   ├── slider.min.js
│   │   │   ├── slider.scoped.css
│   │   │   ├── slider.scoped.min.css
│   │   │   ├── snackbar.css
│   │   │   ├── snackbar.js
│   │   │   ├── snackbar.min.css
│   │   │   ├── snackbar.min.js
│   │   │   ├── snackbar.scoped.css
│   │   │   ├── snackbar.scoped.min.css
│   │   │   ├── tab.css
│   │   │   ├── tab.min.css
│   │   │   ├── tab.scoped.css
│   │   │   ├── tab.scoped.min.css
│   │   │   ├── table.css
│   │   │   ├── table.min.css
│   │   │   ├── table.scoped.css
│   │   │   ├── table.scoped.min.css
│   │   │   ├── tooltip.css
│   │   │   ├── tooltip.min.css
│   │   │   ├── tooltip.scoped.css
│   │   │   ├── tooltip.scoped.min.css
│   │   │   ├── typography.css
│   │   │   ├── typography.min.css
│   │   │   ├── typography.scoped.css
│   │   │   └── typography.scoped.min.css
│   │   ├── fan.svg
│   │   ├── flower.svg
│   │   ├── gem.svg
│   │   ├── ghost-ish.svg
│   │   ├── heart.svg
│   │   ├── helpers
│   │   │   ├── alignment.css
│   │   │   ├── alignment.min.css
│   │   │   ├── alignment.scoped.css
│   │   │   ├── alignment.scoped.min.css
│   │   │   ├── all.css
│   │   │   ├── all.min.css
│   │   │   ├── all.scoped.css
│   │   │   ├── all.scoped.min.css
│   │   │   ├── blur.css
│   │   │   ├── blur.min.css
│   │   │   ├── blur.scoped.css
│   │   │   ├── blur.scoped.min.css
│   │   │   ├── color.css
│   │   │   ├── color.min.css
│   │   │   ├── color.scoped.css
│   │   │   ├── color.scoped.min.css
│   │   │   ├── direction.css
│   │   │   ├── direction.min.css
│   │   │   ├── direction.scoped.css
│   │   │   ├── direction.scoped.min.css
│   │   │   ├── elevate.css
│   │   │   ├── elevate.min.css
│   │   │   ├── elevate.scoped.css
│   │   │   ├── elevate.scoped.min.css
│   │   │   ├── form.css
│   │   │   ├── form.min.css
│   │   │   ├── form.scoped.css
│   │   │   ├── form.scoped.min.css
│   │   │   ├── margin.css
│   │   │   ├── margin.min.css
│   │   │   ├── margin.scoped.css
│   │   │   ├── margin.scoped.min.css
│   │   │   ├── opacity.css
│   │   │   ├── opacity.min.css
│   │   │   ├── opacity.scoped.css
│   │   │   ├── opacity.scoped.min.css
│   │   │   ├── padding.css
│   │   │   ├── padding.min.css
│   │   │   ├── padding.scoped.css
│   │   │   ├── padding.scoped.min.css
│   │   │   ├── position.css
│   │   │   ├── position.min.css
│   │   │   ├── position.scoped.css
│   │   │   ├── position.scoped.min.css
│   │   │   ├── responsive.css
│   │   │   ├── responsive.min.css
│   │   │   ├── responsive.scoped.css
│   │   │   ├── responsive.scoped.min.css
│   │   │   ├── ripple.css
│   │   │   ├── ripple.js
│   │   │   ├── ripple.min.css
│   │   │   ├── ripple.min.js
│   │   │   ├── ripple.scoped.css
│   │   │   ├── ripple.scoped.min.css
│   │   │   ├── scroll.css
│   │   │   ├── scroll.min.css
│   │   │   ├── scroll.scoped.css
│   │   │   ├── scroll.scoped.min.css
│   │   │   ├── shadow.css
│   │   │   ├── shadow.min.css
│   │   │   ├── shadow.scoped.css
│   │   │   ├── shadow.scoped.min.css
│   │   │   ├── size.css
│   │   │   ├── size.min.css
│   │   │   ├── size.scoped.css
│   │   │   ├── size.scoped.min.css
│   │   │   ├── space.css
│   │   │   ├── space.min.css
│   │   │   ├── space.scoped.css
│   │   │   ├── space.scoped.min.css
│   │   │   ├── wave.css
│   │   │   ├── wave.min.css
│   │   │   ├── wave.scoped.css
│   │   │   ├── wave.scoped.min.css
│   │   │   ├── zoom.css
│   │   │   ├── zoom.min.css
│   │   │   ├── zoom.scoped.css
│   │   │   └── zoom.scoped.min.css
│   │   ├── leaf-clover4.svg
│   │   ├── leaf-clover8.svg
│   │   ├── loading-indicator.svg
│   │   ├── material-symbols-outlined.woff2
│   │   ├── material-symbols-rounded.woff2
│   │   ├── material-symbols-sharp.woff2
│   │   ├── material-symbols-subset.woff2
│   │   ├── oval.svg
│   │   ├── pentagon.svg
│   │   ├── pill.svg
│   │   ├── pixel-circle.svg
│   │   ├── pixel-triangle.svg
│   │   ├── puffy-diamond.svg
│   │   ├── puffy.svg
│   │   ├── semicircle.svg
│   │   ├── settings
│   │   │   ├── all.css
│   │   │   ├── all.min.css
│   │   │   ├── all.scoped.css
│   │   │   ├── all.scoped.min.css
│   │   │   ├── dark.css
│   │   │   ├── dark.min.css
│   │   │   ├── dark.scoped.css
│   │   │   ├── dark.scoped.min.css
│   │   │   ├── font.css
│   │   │   ├── font.min.css
│   │   │   ├── font.scoped.css
│   │   │   ├── font.scoped.min.css
│   │   │   ├── global.css
│   │   │   ├── global.min.css
│   │   │   ├── global.scoped.css
│   │   │   ├── global.scoped.min.css
│   │   │   ├── light.css
│   │   │   ├── light.min.css
│   │   │   ├── light.scoped.css
│   │   │   ├── light.scoped.min.css
│   │   │   ├── reset.css
│   │   │   ├── reset.min.css
│   │   │   ├── reset.scoped.css
│   │   │   ├── reset.scoped.min.css
│   │   │   ├── theme.css
│   │   │   ├── theme.js
│   │   │   ├── theme.min.css
│   │   │   ├── theme.min.js
│   │   │   ├── theme.scoped.css
│   │   │   └── theme.scoped.min.css
│   │   ├── sided-cookie12.svg
│   │   ├── sided-cookie4.svg
│   │   ├── sided-cookie6.svg
│   │   ├── sided-cookie7.svg
│   │   ├── sided-cookie9.svg
│   │   ├── slanted.svg
│   │   ├── soft-boom.svg
│   │   ├── soft-burst.svg
│   │   ├── square.svg
│   │   ├── sunny.svg
│   │   ├── triangle.svg
│   │   ├── very-sunny.svg
│   │   ├── wavy-circle.svg
│   │   └── wavy.svg
│   ├── css
│   │   ├── base.css
│   │   ├── layout-effects.css
│   │   ├── project.css
│   │   ├── tokens.css
│   │   └── yoigapura.css
│   ├── js
│   │   └── app.js
│   └── material-dynamic-colors
│       └── material-dynamic-colors.min.js
├── contents
│   ├── LICENSE
│   └── images
│       ├── background-image_1.webp
│       ├── background-index.webp
│       ├── profile-photo.jpeg
│       └── profile-photo.webp
├── google5e114a58aff1b8b2.html
├── index.html
├── repositories
│   ├── data
│   │   ├── repobuilder.js
│   │   ├── repos
│   │   │   ├── MirAI.txt
│   │   │   ├── _skeleton.txt
│   │   │   ├── createm3u.js.txt
│   │   │   └── epubCreator.js.txt
│   │   └── template.html
│   ├── index.html
│   └── stories
│       ├── MirAI.html
│       ├── createm3u.js.html
│       └── epubCreator.js.html
└── yoigapura
    ├── index.html
    └── books
        ├── data
        │   ├── bookbuilder.js
        │   ├── books
        │   │   ├── CPKv1.txt
        │   │   └── _skeleton.txt
        │   └── template.html
        └── stories
```

## 2. HTML Structure

### Boilerplate Minimal

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#DB84FF">
  <link rel="icon" type="image/png" href="/contents/images/profile-photo.webp">
  <title>{{title}} — YogabyAllwaysever</title>
  <meta name="description" content="{{description}}">

  <!-- Tandai JS aktif lebih awal (anti-FOUC) -->
  <script>document.documentElement.classList.add('js');</script>

  <!-- BeerCSS CDN (offline) -->
  <link href="/assets/beercss/beer.min.css" rel="stylesheet" />
  <script type="module" src="/assets/beercss/beer.min.js"></script>
  <script type="module" src="/assets/material-dynamic-colors/material-dynamic-colors.min.js"></script>

  <!-- Modular CSS -->
  <link rel="stylesheet" href="assets/css/tokens.css">
  <link rel="stylesheet" href="assets/css/base.css">
  <link rel="stylesheet" href="assets/css/layout-effects.css">
</head>
<body class="loading">

<script>
  // Mode gelap/terang mengikuti perangkat — init cepat (anti-FOUC)
  (function(){
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    function apply(){ document.body.classList.toggle('dark', mq.matches); }
    apply();
    if (mq.addEventListener) mq.addEventListener('change', apply);
  })();
</script>

<!-- BACKGROUND DINAMIS (opt-in) -->
<div id="bg-scene" aria-hidden="true">
  <div id="bg-image"></div>
  <div id="bg-scrim"></div>
</div>

<!-- LOADING SCREEN (opt-in) -->
<div id="loader" role="status" aria-live="polite">
  <div class="shape loading-indicator extra fast-rotate"></div>
  <small>Memuat…</small>
</div>
<noscript><style>#loader{display:none}body.loading{overflow:auto}</style></noscript>

<!-- TOP APP BAR (opt-in) -->
<header class="topbar" id="topbar">
  <div class="topbar-inner">
    <button class="circle transparent topbar-btn" id="menu-btn" aria-label="Buka menu" aria-controls="menu-drawer" aria-expanded="false">
      <i>menu</i>
    </button>
    <a href="#top" class="topbar-brand">@YogabyAllwaysever</a>
    <a href="repositories/index.html" class="button small fill topbar-cta">
      <span>Proyek</span>
    </a>
  </div>
</header>

<dialog id="menu-drawer" class="left menu-drawer" aria-label="Menu navigasi">
  <div class="drawer-head">
    <div class="shape flower small rotate tertiary"><i class="small">favorite</i></div>
    <div>
      <h6 class="no-line">Navigasi</h6>
      <small>YogabyAllwaysever</small>
    </div>
    <button class="circle transparent" id="menu-close" aria-label="Tutup menu">
      <i>close</i>
    </button>
  </div>

  <div class="divider"></div>

  <nav class="menu-nav" aria-label="Navigasi utama">
    <a href="#kenalan" class="menu-link"><i>person</i><span>Kenalan</span></a>
    <a href="#allwaysever" class="menu-link"><i>rocket_launch</i><span>Allwaysever</span></a>
    <a href="#proyek" class="menu-link"><i>code</i><span>Proyek &amp; Karya</span></a>
    <a href="#tulisan" class="menu-link"><i>edit_note</i><span>Sudut Penulisanku</span></a>
    <a href="#musik" class="menu-link"><i>music_note</i><span>Lagu Favorit</span></a>
    <a href="#ngoprek" class="menu-link"><i>build</i><span>Lagi Ngoprek</span></a>
    <a href="#kontak" class="menu-link"><i>mail</i><span>Ngobrol Yuk</span></a>
  </nav>

  <div class="drawer-foot">
    <a class="button responsive" style="margin-bottom: 5em;" href="repositories/index.html" target="_blank" rel="noopener">
      <i>folder</i><span>Lihat Projects</span>
    </a>
    <a class="button responsive fill" href="https://github.com/YogabyAllwaysever" target="_blank" rel="noopener">
      <i>code</i><span>GitHub Profile</span>
    </a>
  </div>
</dialog>

<main class="responsive" id="top">
  <!-- content here -->
</main>

<footer class="padding center-align">
  <div class="row center-align">
    <div class="shape flower tiny rotate tertiary"><i class="small">favorite</i></div>
  </div>
  <p>Copyright © 2026-Sekarang <strong>YogabyAllwaysever</strong><br>Konten dilisensikan di bawah CC BY-SA<br>Dibuat dengan 💪 dan 💜</p>
</footer>

<script src="assets/js/app.js" defer></script>

</body>
</html>
```

**Notes**:
- Class `loading` di `<body>` wajib kalau pakai loader
- Urutan loading: inline `js` class → BeerCSS → custom CSS → body → inline dark-mode script → bg-scene → loader → topbar → drawer → main → footer → app.js (`defer`)
- Loader dan background scene itu optional, tergantung kebutuhan halaman
- `<title>` di index pakai format `<name> — <tagline>`; di subpage pakai `{{title}} — YogabyAllwaysever`
- `theme-color` meta wajib untuk mobile browser UI (nilai bisa diganti sesuai warna brand)
- Inline style `margin-top: clamp(...)` di hero itu **satu-satunya pengecualian** yang diizinkan — gunanya buat hero spacing responsif. Jangan ditiru untuk hal lain.
- Untuk drawer di halaman selain index, ganti href `#section` → `/index.html#section` biar anchor-nya jalan lintas halaman.

## 3. Layout Components

### Topbar

Struktur wajib:

```html
<header class="topbar" id="topbar">
  <div class="topbar-inner">
    <button class="circle transparent topbar-btn" id="menu-btn" aria-label="Buka menu" aria-controls="menu-drawer" aria-expanded="false">
      <i>menu</i>
    </button>
    <a href="#top" class="topbar-brand">@YogabyAllwaysever</a>
    <a href="repositories/index.html" class="button small fill topbar-cta">
      <span>Proyek</span>
    </a>
  </div>
</header>
```

**Behavior**:
- Auto hide saat scroll down (setelah 160px) → class `.nav-hidden`
- Auto show saat scroll up
- Background blur saat scroll > 24px → class `.scrolled`
- Hidden saat drawer menu terbuka → class `.nav-hidden`
- `aria-expanded` di `#menu-btn` wajib di-toggle JS (true saat drawer open, false saat closed)

### Drawer Menu

Struktur wajib:

```html
<dialog id="menu-drawer" class="left menu-drawer" aria-label="Menu navigasi">
  <div class="drawer-head">
    <div class="shape flower small rotate tertiary"><i class="small">favorite</i></div>
    <div>
      <h6 class="no-line">Navigasi</h6>
      <small>YogabyAllwaysever</small>
    </div>
    <button class="circle transparent" id="menu-close" aria-label="Tutup menu">
      <i>close</i>
    </button>
  </div>

  <div class="divider"></div>

  <nav class="menu-nav" aria-label="Navigasi utama">
    <a href="#kenalan" class="menu-link"><i>person</i><span>Kenalan</span></a>
    <a href="#allwaysever" class="menu-link"><i>rocket_launch</i><span>Allwaysever</span></a>
    <a href="#proyek" class="menu-link"><i>code</i><span>Proyek &amp; Karya</span></a>
    <a href="#tulisan" class="menu-link"><i>edit_note</i><span>Sudut Penulisanku</span></a>
    <a href="#musik" class="menu-link"><i>music_note</i><span>Lagu Favorit</span></a>
    <a href="#ngoprek" class="menu-link"><i>build</i><span>Lagi Ngoprek</span></a>
    <a href="#kontak" class="menu-link"><i>mail</i><span>Ngobrol Yuk</span></a>
  </nav>

  <div class="drawer-foot">
    <a class="button responsive" style="margin-bottom: 5em;" href="repositories/index.html" target="_blank" rel="noopener">
      <i>folder</i><span>Lihat Projects</span>
    </a>
    <a class="button responsive fill" href="https://github.com/YogabyAllwaysever" target="_blank" rel="noopener">
      <i>code</i><span>GitHub Profile</span>
    </a>
  </div>
</dialog>
```

**Notes**:
- Link di drawer harus punya class `.menu-link`
- Icon pakai Material Symbols format `<i>icon_name</i>`
- Drawer otomatis close saat link diklik
- `drawer-head` selalu punya 3 bagian: shape dekorasi (kiri), heading + small (tengah), close button (kanan)
- href `#section` cuma jalan di index. Di halaman lain, ganti jadi `/index.html#section` (atau path relatif sesuai lokasi halaman).

### Background Scene (Optional)

```html
<div id="bg-scene" aria-hidden="true">
  <div id="bg-image"></div>
  <div id="bg-scrim"></div>
</div>
```

**Customization**:
- Override background image: `style="--bg-image-url: url('/path/to/image.jpg')"` di `#bg-scene`
- Default opacity: 0.12 (light), 0.30 (dark)
- Auto fade saat scroll
- Parallax effect (disabled kalau `prefers-reduced-motion`)

### Loader (Optional)

```html
<div id="loader" role="status" aria-live="polite">
  <div class="shape loading-indicator extra fast-rotate"></div>
  <small>Memuat…</small>
</div>
<noscript><style>#loader{display:none}body.loading{overflow:auto}</style></noscript>
```

**Notes**:
- Minimum show time: 1000ms
- Auto hide setelah `window.load` atau timeout 5000ms
- Dispatch event `app:ready` setelah hide
- Body harus punya class `loading`
- `<noscript>` block wajib — kalau JS mati, loader hilang dan scroll aktif lagi

## 4. Content Patterns

### Section Structure

```html
<main class="responsive" id="top">

  <header class="padding" style="margin-top: clamp(8rem, 26vh, 25em)">
    <!-- hero: h1, tagline, shapes dekorasi -->
  </header>

  <div class="divider"></div>

  <section id="section-name" class="padding">
    <h2>Judul Section</h2>
    <p>Deskripsi</p>
    <!-- content -->
  </section>

  <div class="divider"></div>

  <section id="section-name-2" class="padding">
    <!-- content -->
  </section>

</main>
```

**Notes**:
- Setiap section **wajib** punya `id` untuk anchor links
- `class="padding"` wajib di tiap section (BeerCSS spacing)
- Pemisah antar section pakai `<div class="divider"></div>`
- Auto scroll-margin-top: 4.75rem (dari topbar) — udah di-handle CSS
- Reveal animation otomatis untuk semua children kecuali `.no-reveal`

### Grid System

```html
<div class="grid">
  <article class="card s12 m6 l4">
    <!-- card content -->
  </article>
  <article class="card s12 m6 l4">
    <!-- card content -->
  </article>
</div>
```

**Notes**:
- Kelas responsive (`s12 m6 l4`) ditaruh **langsung di `<article class="card ...">`**, bukan di wrapper `<div>`
- Wrapper `.grid` tetap diperlukan buat layout
- Breakpoints: `s*` (mobile), `m*` (tablet), `l*` (desktop)

### Project Card Pattern

```html
<div class="grid">
  <article class="card s12 m6 l4">
    <div class="shape very-sunny large primary">
      <i class="large" data-icon>book<img src="https://.../icon-badge.png" alt="Ikon"></i>
    </div>
    <h5>Nama Proyek</h5>
    <p>Deskripsi singkat proyek.</p>
    <ul>
      <li>Stacks: Node.js, JavaScript</li>
      <li>Status: Masih Dikembangkan</li>
      <li>Sejak: 2026</li>
      <li>Peran: Owner</li>
    </ul>
    <progress class="wavy"></progress>
    <a class="button responsive fill" href="repositories/stories/nama-proyek.html">
      <i>auto_stories</i><span>Baca cerita lengkap</span>
    </a>
    <nav class="wrap">
      <a class="button small fill" href="https://github.com/..." target="_blank" rel="noopener">
        <i>code</i><span>GitHub</span>
      </a>
      <a class="button small border" href="https://github.com/.../archive/refs/heads/main.zip" target="_blank" rel="noopener">
        <i>download</i><span>Download Repo</span>
      </a>
    </nav>
  </article>
</div>
```

**Notes**:
- Icon pakai `<div class="shape ...">` sebagai bingkai, di dalamnya `<i data-icon>` dengan fallback Material Symbols + `<img>` opsional
- Meta (stacks, status, tahun, peran) pakai `<ul><li>`, bukan `.chip`
- `<progress class="wavy">` opsional buat progress bar status
- Tombol aksi pakai `<nav class="wrap">` sebagai container
- Icon dengan gambar: `<i data-icon>fallback_name<img src="..."></i>` — auto fallback kalau gambar gagal load

### Story Page Pattern

```html
<main class="responsive" id="top">

  <section id="top" class="padding">
    <div class="chip">Kategori</div>
    <h1>Judul Cerita</h1>
    <p class="tagline">Tagline</p>

    <div class="chip">Badge 1</div>
    <div class="chip">Badge 2</div>

    <div class="meta">
      <div>Stacks: HTML, CSS, JS</div>
      <div>Tahun: 2025-2026</div>
    </div>
  </section>

  <div class="divider"></div>

  <section class="padding">
    <article>
      <!-- isi cerita -->
    </article>
  </section>

  <div class="divider"></div>

  <section class="padding">
    <nav>
      <a href="/index.html" class="button">
        <i>home</i><span>Semua proyek</span>
      </a>
    </nav>
  </section>

</main>
```

**Notes**:
- Di story page, `main` juga punya `id="top"` biar brand link topbar tetap works
- Tombol balik ke index pakai `href="/index.html"` (path absolut, karena halaman ada di `repositories/stories/`)

## 5. Icon System

### Material Symbols

Format: `<i>icon_name</i>`

```html
<i>home</i>
<i>favorite</i>
<i>code</i>
```

**Notes**:
- Icon otomatis inherit color dari parent
- Size otomatis sesuai context (`.small` / `.large` / `.extra` buat override)
- List icon: https://fonts.google.com/icons

### Icon dengan Gambar

```html
<i data-icon>
  <img src="icon-url" alt="deskripsi ikon">
</i>
```

**Behavior**:
- Auto add class `.has-img` kalau gambar berhasil load
- Auto remove `<img>` kalau gagal load → fallback ke icon name di dalam `<i>`
- Contoh: `<i data-icon>book<img src="badge.png" alt="..."></i>` → kalau `badge.png` gagal, tampil icon `book`

## 6. Animation & Interaction

### Reveal on Scroll

**Auto-applied to**:
- `main > .divider`
- `main > section > *:not(.grid):not(.no-reveal)`
- `main > section > .grid > *:not(.no-reveal)`
- `main > header > *:not(.no-reveal)`
- `header:not(.topbar) > *:not(.no-reveal)`
- `footer > *:not(.no-reveal)`

**Skip animation**:
```html
<div class="no-reveal">
  <!-- konten -->
</div>
```

**Notes**:
- Stagger delay otomatis (max 5 siblings)
- Threshold: 0.12
- Root margin: `0px 0px -5% 0px`
- Disabled kalau `prefers-reduced-motion`

### Topbar Behavior

- Scroll down > 160px → auto hide (`.nav-hidden`)
- Scroll up → auto show
- Scroll > 24px → background blur (`.scrolled`)
- Drawer open → hidden (`.nav-hidden` + `aria-expanded` toggle)

### Reduced Motion

Semua animation respect `prefers-reduced-motion: reduce`:
- Loader transition disabled
- Parallax disabled
- Reveal animation tetap jalan tapi instant

## 7. Theming & Dark Mode

### Auto-detect

Inline script di `<body>` (anti-FOUC, jalan sebelum paint):

```javascript
(function(){
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  function apply(){ document.body.classList.toggle('dark', mq.matches); }
  apply();
  if (mq.addEventListener) mq.addEventListener('change', apply);
})();
```

**Notes**:
- Auto toggle class `.dark` di `<body>`
- Listen perubahan sistem real-time
- Wajib inline (bukan di `app.js`) biar anti-FOUC
- `js` class di `<html>` ditambah lewat inline script di `<head>` (juga anti-FOUC)

### CSS Variables

**Light mode**:
```css
--bg-base-opacity: 0.12;
```

**Dark mode**:
```css
--bg-base-opacity: 0.30;
```

**Override manual**:
```html
<div style="--bg-image-url: url('/custom-bg.jpg')">
  <!-- konten -->
</div>
```

## 8. BeerCSS Usage

### Common Classes

**Layout**:
- `.grid` — grid system wrapper
- `.s12`, `.m6`, `.l4` — responsive columns (taruh di child, misal `<article class="card s12 m6 l4">`)
- `.left-align`, `.center-align`, `.right-align`
- `.padding` — spacing section
- `.responsive` — helper responsive (dipakai di `<main>`)
- `.wrap` — flex-wrap container (buat button group)
- `.row` — horizontal flex row
- `.max` — flex-grow helper (ambil sisa ruang)

**Components**:
- `.card` — card container
- `.button` — button
- `.button.small`, `.button.large`, `.button.fill`, `.button.border`, `.button.responsive` — variants
- `.chip` — badge/tag
- `.chip.fill` — chip dengan background fill
- `.circle` — circular button/icon
- `.transparent` — background transparan
- `.divider` — horizontal divider
- `.shape` — shape dekorasi (bentuk SVG BeerCSS)
- `.shape.flower`, `.shape.burst`, `.shape.very-sunny`, `.shape.sided-cookie9`, `.shape.loading-indicator`, dll
- `.rotate`, `.fast-rotate`, `.slow-rotate` — animasi rotasi
- `.primary`, `.secondary`, `.tertiary`, `.primary-container` — color variants

**Forms**:
- `.input` — text input
- `.textarea` — textarea
- `.select` — select dropdown
- `.checkbox` — checkbox
- `.radio` — radio button

**Progress**:
- `progress` — linear progress
- `progress.wavy` — wavy progress (dipakai di project card)
- `.circle` — circular progress

**Typography**:
- `h1`–`h6` — headings (BeerCSS style tag langsung, bukan class)
- `p` — paragraph
- `.small` — small text
- `.bold` — bold text
- `.no-line` — hapus line-height default (dipakai di drawer heading)

### Finding New Classes

Kalau butuh class yang gak ada di list atas:
1. Cek dokumentasi BeerCSS: https://www.beercss.com/
2. Cek file `beercss.min.css` yang udah di-include
3. Search di Google: "BeerCSS [component name]"

**Notes**:
- BeerCSS udah offline, jadi gak perlu CDN
- Semua class udah available di `beercss.min.css`
- Custom styles ada di `layout-effects.css`
- Kalau perlu shape baru, cek `/assets/beercss/*.svg` (contoh: `flower.svg`, `burst.svg`, `very-sunny.svg`, `sided-cookie9.svg`, `loading-indicator.svg`)

## 9. AI Coding Rules

### Do's

✅ **Selalu pakai**:
- Semantic HTML (`<main>`, `<section>`, `<article>`, `<nav>`, `<footer>`, `<header>`)
- Material Symbols untuk icons (`<i>icon_name</i>`)
- BeerCSS classes untuk styling
- Responsive grid system (`s12 m6 l4` di `<article class="card ...">`)
- ARIA labels untuk interactive elements
- `scroll-margin-top` untuk anchor targets (udah auto dari CSS)
- `<div class="divider"></div>` pemisah antar section

✅ **Struktur yang konsisten**:
- `<head>`: meta lengkap (charset, viewport, theme-color, favicon, description, title, `js` class script, BeerCSS, custom CSS)
- `<body>`: dark-mode inline script → bg-scene → loader → topbar → drawer → main → footer → app.js
- Topbar → Drawer → Main → Footer
- Section dengan `id` + `class="padding"` untuk anchor links
- Grid wrapper `.grid` + article dengan responsive classes
- Cards untuk content blocks
- Project card: shape icon → h5 → p → ul meta → progress → button story → nav buttons

✅ **Accessibility**:
- `aria-expanded` untuk toggle buttons (wajib di `#menu-btn`)
- `aria-controls` untuk button yang kontrol drawer
- `aria-label` untuk icon-only buttons
- `alt` text untuk images
- `lang="id"` di `<html>`
- `role="status" aria-live="polite"` untuk loader
- Safe-area-inset untuk notch/home indicator

### Don'ts

❌ **Jangan**:
- Pakai inline styles (kecuali CSS variables + hero `margin-top: clamp(...)`)
- Hapus class `.loading` dari `<body>` kalau pakai loader
- Hapus `id="topbar"` atau `id="menu-drawer"` (JS depend on it)
- Hapus `id="top"` di `<main>` (brand link `#top` butuh ini)
- Pakai framework lain (React, Vue, dll)
- Tambah dependency baru tanpa diskusi
- Hardcode warna (pakai CSS variables dari BeerCSS)
- Lupa test di dark mode
- Taruh kelas responsive di wrapper `<div>` (harus di `<article class="card ...">`)
- Pakai `<progress class="circle">` untuk loader (pakai `<div class="shape loading-indicator extra fast-rotate">`)
- Pakai `.chip` untuk meta project (pakai `<ul><li>`)

### Performance

- Lazy load images: `loading="lazy"`
- Use `will-change` sparingly (udah di-set di CSS)
- Minimize DOM manipulation
- Use event delegation untuk dynamic content
- Debounce scroll events (udah di-handle di app.js)
- Script `app.js` pakai `defer`
- Inline script anti-FOUC (dark mode + `js` class) **wajib** biar gak flicker

### Checklist Before "Done"

- [ ] HTML valid (no unclosed tags)
- [ ] `<head>` lengkap: meta, favicon, theme-color, description, title, `js` script, CSS
- [ ] Inline dark-mode script ada di `<body>` sebelum konten
- [ ] `<main class="responsive" id="top">` ada
- [ ] All sections have `id` + `class="padding"` attributes
- [ ] Divider antar section ada
- [ ] Icons use Material Symbols format `<i>icon_name</i>`
- [ ] Card responsive classes di `<article>`, bukan wrapper
- [ ] Responsive grid used for layout
- [ ] Dark mode tested
- [ ] Mobile tested (safe-area-inset)
- [ ] Accessibility checked (ARIA labels, `aria-expanded`, `aria-controls`)
- [ ] No console errors
- [ ] Loader works (if used) + `<noscript>` block ada
- [ ] Topbar behavior works (`.nav-hidden`, `.scrolled`)
- [ ] Drawer menu works (`aria-expanded` toggle)
- [ ] Reveal animation works
- [ ] Parallax works (if bg-scene used)
- [ ] Footer pakai `class="padding center-align"` + shape dekorasi

## 10. Examples

### Example 1: Simple Section

```html
<section id="about" class="padding">
  <h2>Tentang Aku</h2>
  <p>Deskripsi singkat tentang diri kamu.</p>

  <div class="grid">
    <article class="card s12 m6">
      <h5>Skill 1</h5>
      <p>Deskripsi skill.</p>
    </article>
    <article class="card s12 m6">
      <h5>Skill 2</h5>
      <p>Deskripsi skill.</p>
    </article>
  </div>
</section>
```

### Example 2: Project List

```html
<section id="proyek" class="padding">
  <h2>Proyek & Karya</h2>
  <p>Semua yang pernah aku bangun.</p>

  <div class="grid">
    <article class="card s12 m6 l4">
      <div class="shape very-sunny large primary">
        <i class="large" data-icon>book<img src="icon1.png" alt="Ikon Project 1"></i>
      </div>
      <h5>Project 1</h5>
      <p>Description</p>
      <ul>
        <li>Stacks: HTML, CSS, JS</li>
        <li>Status: Active</li>
      </ul>
      <a class="button responsive fill" href="repositories/stories/project-1.html">
        <i>auto_stories</i><span>Baca cerita lengkap</span>
      </a>
      <nav class="wrap">
        <a href="#" class="button small fill" target="_blank" rel="noopener">
          <i>code</i><span>GitHub</span>
        </a>
      </nav>
    </article>

    <article class="card s12 m6 l4">
      <div class="shape clamshell large secondary">
        <i class="large" data-icon>robot</i>
      </div>
      <h5>Project 2</h5>
      <p>Description</p>
      <ul>
        <li>Stacks: Node.js</li>
        <li>Status: Archived</li>
      </ul>
      <a class="button responsive fill" href="repositories/stories/project-2.html">
        <i>auto_stories</i><span>Baca cerita lengkap</span>
      </a>
    </article>
  </div>
</section>
```

### Example 3: Contact Section

```html
<section id="kontak" class="padding">
  <h2>Ngobrol Yuk!</h2>
  <p>Mau diskusi atau kolaborasi? Mampir aja ke sini:</p>

  <div class="grid">
    <div class="s12 m6">
      <a class="button responsive large" href="https://instagram.com/username" target="_blank" rel="noopener">
        <i>photo_camera</i><span>Instagram · @username</span>
      </a>
    </div>
    <div class="s12 m6">
      <a class="button responsive large fill" href="mailto:email@example.com">
        <i>mail</i><span>Kirim Email</span>
      </a>
    </div>
  </div>
</section>
```

---

**Catatan tambahan buat AI Coding**:
- File tree di Section 1 masih akurat, gak diubah
- Baca `layout-effects.css` buat detail styling (`.topbar`, `.menu-drawer`, `.shape`, dll)
- Baca `app.js` buat detail behavior (dark mode, topbar scroll, drawer toggle, reveal, parallax)
- Test di browser sebelum commit
- Kalau ada pertanyaan, tanya user dulu jangan ngarang
- Good luck!