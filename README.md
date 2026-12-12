# peodyepod — website

Situs statis (HTML + CSS + JS). Tidak perlu build; buka `index.html` atau unggah seluruh folder ke hosting (mis. GitHub Pages).

## Struktur

```
index.html                  Kerangka halaman (markup saja)
assets/
  css/styles.css            Token warna, tema split/dark/light, hero, komponen
  js/
    tailwind-config.js      Konfigurasi Tailwind CDN (font + warna `accent`)
    utils.js                Helper bersama (namespace `Site`): loop animasi, canvas, escape
    config.js               ← SEMUA KONTEN: proyek, lab, logbook, sosial, sinyal RF, pencarian
    artwork.js              Ilustrasi SVG kartu proyek
    preloader.js            Animasi intro
    hero.js                 Jam WIB, wordmark navbar, tema, split-screen hero
    canvases.js             Canvas topo-wave, waterfall, plot polar
    render.js               Membangun bagian konten dari config
    ui.js                   Modal, command palette (Ctrl+K atau /), pintasan keyboard
```

Urutan `<script>` di `index.html` penting (utils → config → … → ui).

## Cara mengubah

- **Teks/proyek/logbook/sosial**: edit `assets/js/config.js`. Tidak perlu menyentuh HTML.
- **Warna aksen**: ubah satu baris `--accent-rgb` di `assets/css/styles.css`. Tailwind, CSS, canvas, dan SVG ikut berubah.
- **Menambah entri pencarian**: tambahkan ke `commandPalette` di `config.js`. Tautan sosial yang punya field `palette` otomatis masuk.

## Catatan

- Tailwind dimuat lewat CDN (`cdn.tailwindcss.com`), cocok untuk situs pribadi. Untuk produksi yang lebih ringan, kompilasi Tailwind dengan CLI dan ganti tag `<script>` CDN dengan file CSS hasil build.
