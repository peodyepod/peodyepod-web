/* ==========================================================================
   utils.js — helper bersama. Dimuat pertama; menyediakan namespace `Site`.
   ========================================================================== */
window.Site = (function () {
  const root = document.documentElement;
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  /** Status bersama antar modul. */
  const state = { signalKey: 'uhf' };

  /** Baca CSS variable dari :root. */
  function cssVar(name) {
    return getComputedStyle(root).getPropertyValue(name).trim();
  }

  /** Aksen sebagai "r, g, b" (untuk dipakai di canvas). Sumber: --accent-rgb. */
  function accentChannels() {
    const parts = cssVar('--accent-rgb').split(/\s+/).map(Number);
    return parts.length === 3 && parts.every(Number.isFinite) ? parts : [157, 92, 255];
  }

  /** rgb()/rgba() dari aksen; `shade` < 1 menggelapkan, `alpha` opsional. */
  function accent(alpha, shade = 1) {
    const [r, g, b] = accentChannels().map(v => Math.round(v * shade));
    return alpha == null ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  /** Escape HTML untuk teks yang disisipkan lewat innerHTML. */
  function esc(value) {
    return String(value).replace(/[&<>"']/g, ch => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
    ));
  }

  const prefersReducedMotion = () => reducedMotionQuery.matches;

  /**
   * Loop requestAnimationFrame yang hanya berjalan saat elemen terlihat di layar
   * dan tab aktif. Dengan "reduced motion", digambar satu frame statis saja.
   */
  function loop(el, draw) {
    let id = null;
    let visible = true;

    const frame = (t) => {
      id = requestAnimationFrame(frame);
      draw(t);
    };
    const start = () => {
      if (id == null && visible && !document.hidden && !prefersReducedMotion()) {
        id = requestAnimationFrame(frame);
      }
    };
    const stop = () => {
      if (id != null) { cancelAnimationFrame(id); id = null; }
    };

    if (el && 'IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        visible = entries[entries.length - 1].isIntersecting;
        visible ? start() : stop();
      }).observe(el);
    }
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    reducedMotionQuery.addEventListener?.('change', () => (prefersReducedMotion() ? stop() : start()));

    if (prefersReducedMotion()) requestAnimationFrame(draw);
    else start();

    return { start, stop };
  }

  /**
   * Samakan resolusi canvas dengan ukuran CSS-nya (dan devicePixelRatio bila diminta).
   * Mengembalikan objek yang selalu menyimpan ukuran logis terbaru: { w, h }.
   */
  function fitCanvas(canvas, { fallbackW = 300, fallbackH = 150, dpr = true } = {}) {
    const size = { w: fallbackW, h: fallbackH };
    const ctx = canvas.getContext('2d');

    function resize() {
      const ratio = dpr ? Math.min(window.devicePixelRatio || 1, 2) : 1;
      size.w = canvas.clientWidth || fallbackW;
      size.h = canvas.clientHeight || fallbackH;
      canvas.width = Math.round(size.w * ratio);
      canvas.height = Math.round(size.h * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    resize();
    if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);
    else window.addEventListener('resize', resize);
    return size;
  }

  return { state, cssVar, accent, esc, loop, fitCanvas, prefersReducedMotion };
})();
