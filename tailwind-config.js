/* Konfigurasi Tailwind (CDN). Harus dimuat SETELAH script cdn.tailwindcss.com. */
if (window.tailwind) {
  tailwind.config = {
    theme: {
      extend: {
        fontFamily: {
          sans: ['"Plus Jakarta Sans"', 'sans-serif'],
          mono: ['"IBM Plex Mono"', 'monospace'],
        },
        colors: {
          // Satu aksen, dibaca dari CSS variable --accent-rgb (lihat styles.css).
          // Mendukung modifier opasitas, mis. `to-accent/80`.
          accent: 'rgb(var(--accent-rgb) / <alpha-value>)',
        },
      },
    },
  };
}
