/* ==========================================================================
   hero.js — jam WIB, wordmark navbar, tema (split/dark/light),
   mesin split-screen hero, dan latar glyph ASCII.
   ========================================================================== */

/* --------------------------------------------------------------------------
   Jam WIB (navbar + footer)
   -------------------------------------------------------------------------- */
(function initClock() {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });
  const navClock = document.getElementById('navClock');
  const footerClock = document.getElementById('footerClock');

  function update() {
    const timeStr = formatter.format(new Date());
    if (navClock) navClock.textContent = timeStr.slice(0, 5);
    if (footerClock) footerClock.textContent = `${timeStr} WIB`;
  }
  update();
  setInterval(update, 1000);
})();

/* --------------------------------------------------------------------------
   Wordmark navbar: huruf "terhapus" saat scroll turun, "diketik" saat naik.
   Loop hanya jalan selama nilai belum konvergen (tidak boros saat diam).
   -------------------------------------------------------------------------- */
(function initScrollBrandWordmark() {
  const wrap = document.getElementById('navBrandWordWrap');
  const textEl = document.getElementById('navBrandText');
  const cursorEl = document.getElementById('navBrandCursor');
  if (!wrap || !textEl || !cursorEl) return;

  const FULL_WORD = 'peodyepod';
  const TOTAL = FULL_WORD.length;
  const SCROLL_RANGE = 260;

  const progressFromScroll = () => Math.min(1, Math.max(0, (window.scrollY || 0) / SCROLL_RANGE));

  let target = progressFromScroll();
  let smooth = target;
  let lastCount = TOTAL;
  let activeTimer = null;
  let running = false;

  function tick() {
    smooth += (target - smooth) * (Site.prefersReducedMotion() ? 1 : 0.22);
    if (Math.abs(target - smooth) < 0.001) smooth = target;

    const count = Math.max(0, Math.min(TOTAL, Math.round((1 - smooth) * TOTAL)));
    const collapsed = count === 0 && smooth >= 0.98;

    if (count !== lastCount) {
      lastCount = count;
      textEl.textContent = FULL_WORD.slice(0, count);

      // Kursor menyala saat huruf berubah, lalu kembali berkedip
      cursorEl.classList.remove('is-idle', 'is-hidden');
      cursorEl.classList.add('is-typing');
      clearTimeout(activeTimer);
      activeTimer = setTimeout(() => {
        cursorEl.classList.remove('is-typing');
        const done = lastCount === 0 && smooth >= 0.98;
        cursorEl.classList.add(done ? 'is-hidden' : 'is-idle');
      }, 180);
    } else if (collapsed) {
      cursorEl.classList.remove('is-idle', 'is-typing');
      cursorEl.classList.add('is-hidden');
    } else if (count === TOTAL && smooth <= 0.02 && !cursorEl.classList.contains('is-typing')) {
      cursorEl.classList.remove('is-hidden');
      cursorEl.classList.add('is-idle');
    }

    // Margin kiri ikut menutup saat teks habis, menyisakan emblem saja
    wrap.style.marginLeft = collapsed ? '0px' : '0.625rem';

    if (smooth !== target) requestAnimationFrame(tick);
    else running = false;
  }

  function kick() {
    target = progressFromScroll();
    if (!running) { running = true; requestAnimationFrame(tick); }
  }

  window.addEventListener('scroll', kick, { passive: true });
  window.addEventListener('resize', kick, { passive: true });
  kick();
})();

/* --------------------------------------------------------------------------
   Tema + split-screen hero
   -------------------------------------------------------------------------- */
(function initHeroSplit() {
  const heroSection = document.getElementById('heroSection');
  const overlay = document.getElementById('heroOverlayLayer');
  const divider = document.getElementById('split-divider');
  const reticle = document.getElementById('split-reticle');
  const waveSvg = document.getElementById('split-wave-svg');
  const wavePath = document.getElementById('splitWavePath');
  const waveGlow = document.getElementById('splitWaveGlow');
  const readouts = document.querySelectorAll('.split-readout');
  const themeButtons = document.querySelectorAll('.theme-btn');
  const STORAGE_KEY = 'peodyepod_theme_mode';
  const MODES = ['split', 'dark', 'light'];

  // Kelas aktif/nonaktif tombol tema (mengikuti aksen Tailwind `accent`)
  const BTN_ON = ['bg-accent', 'text-white', 'font-semibold'];
  const BTN_OFF = ['text-[#8E9590]', 'hover:text-[#F3F0E8]'];

  let savedMode = null;
  try { savedMode = localStorage.getItem(STORAGE_KEY); } catch (err) { /* private mode */ }

  let currentMode = MODES.includes(savedMode) ? savedMode : 'split';
  const splitFor = (mode) => (mode === 'dark' ? 0 : mode === 'light' ? 100 : 50);

  let targetSplit = splitFor(currentMode);
  let currentSplit = targetSplit;
  let splitVelocity = 0;

  let targetY = 260;
  let currentY = 260;
  let isDragging = false;
  let idleTimer = null;

  function markTracking() {
    if (!heroSection) return;
    heroSection.classList.add('is-tracking');
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      if (!isDragging) heroSection.classList.remove('is-tracking');
    }, 950);
  }

  function updateDOM(pct, yPx) {
    const clamped = Math.max(0, Math.min(100, pct));
    const pctStr = `${clamped.toFixed(2)}%`;
    const yStr = `${yPx.toFixed(1)}px`;

    if (heroSection) {
      heroSection.style.setProperty('--split-x', pctStr);
      heroSection.style.setProperty('--split-y', yStr);
    }
    if (overlay) overlay.style.clipPath = `inset(0 0 0 ${pctStr})`;
    if (divider) divider.style.left = pctStr;
    if (reticle) reticle.style.top = yStr;

    const lightPct = Math.round(clamped);
    const text = `LIGHT // ${lightPct}%  ·  DARK // ${100 - lightPct}%`;
    readouts.forEach(el => { el.textContent = text; });
  }

  function setThemeMode(mode) {
    currentMode = mode;
    document.documentElement.setAttribute('data-theme-mode', mode);
    try { localStorage.setItem(STORAGE_KEY, mode); } catch (err) { /* private mode */ }
    targetSplit = splitFor(mode);

    themeButtons.forEach(btn => {
      const on = btn.dataset.mode === mode;
      btn.classList.remove(...(on ? BTN_OFF : BTN_ON));
      btn.classList.add(...(on ? BTN_ON : BTN_OFF));
      btn.setAttribute('aria-pressed', String(on));
    });
    snapIfReducedMotion();
  }

  /** Dengan "reduced motion" loop tidak berjalan, jadi terapkan posisi langsung. */
  function snapIfReducedMotion() {
    if (!Site.prefersReducedMotion()) return;
    currentSplit = targetSplit;
    currentY = targetY;
    updateDOM(currentSplit, currentY);
    updateDividerVisibility();
  }

  function updateDividerVisibility() {
    if (!divider) return;
    const visible = currentSplit > 0.4 && currentSplit < 99.6;
    divider.style.opacity = visible ? '1' : '0';
    divider.style.pointerEvents = visible ? 'auto' : 'none';
  }

  setThemeMode(currentMode);
  themeButtons.forEach(btn => btn.addEventListener('click', () => setThemeMode(btn.dataset.mode)));

  function handlePointer(clientX, clientY) {
    if (!heroSection) return;
    const rect = heroSection.getBoundingClientRect();
    if (rect.width <= 0) return;

    markTracking();
    targetY = Math.max(44, Math.min(rect.height - 44, clientY - rect.top));
    if (currentMode === 'split') {
      const ratio = ((clientX - rect.left) / rect.width) * 100;
      targetSplit = Math.max(4, Math.min(96, ratio));
    }
    snapIfReducedMotion();
  }

  // Satu listener pointermove (mencakup mouse & pen); touchmove tetap dipakai untuk layar sentuh.
  window.addEventListener('pointermove', (e) => {
    if (!heroSection) return;
    const rect = heroSection.getBoundingClientRect();
    const inside = e.clientY >= rect.top && e.clientY <= rect.bottom &&
                   e.clientX >= rect.left && e.clientX <= rect.right;
    if (isDragging || inside) handlePointer(e.clientX, e.clientY);
  }, { passive: true });

  if (heroSection) {
    heroSection.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches.length > 0) handlePointer(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
  }

  if (divider) {
    divider.addEventListener('mousedown', (e) => {
      e.preventDefault();
      if (currentMode !== 'split') setThemeMode('split');
      isDragging = true;
      markTracking();
    });
    divider.addEventListener('touchstart', (e) => {
      if (currentMode !== 'split') setThemeMode('split');
      isDragging = true;
      if (e.touches && e.touches.length > 0) handlePointer(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    divider.addEventListener('dblclick', () => {
      setThemeMode('split');
      targetSplit = 50;
      markTracking();
      snapIfReducedMotion();
    });
  }

  const stopDrag = () => { isDragging = false; };
  window.addEventListener('mouseup', stopDrag);
  window.addEventListener('touchend', stopDrag);
  window.addEventListener('touchcancel', stopDrag);

  // --- Loop animasi (hanya saat hero terlihat) ---
  function syncSvgDimensions() {
    if (!waveSvg || !heroSection) return;
    const h = heroSection.offsetHeight || 680;
    waveSvg.setAttribute('viewBox', `0 0 48 ${h}`);
    if (targetY === 260) {
      targetY = h * 0.42;
      currentY = targetY;
    }
  }
  syncSvgDimensions();
  window.addEventListener('resize', syncSvgDimensions);
  updateDOM(currentSplit, currentY); // posisi awal sesuai mode tersimpan, tanpa menunggu frame pertama

  function tick(now) {
    const prevX = currentSplit;
    const prevY = currentY;

    currentSplit += (targetSplit - currentSplit) * 0.14;
    currentY += (targetY - currentY) * 0.18;

    const vx = Math.abs(currentSplit - prevX);
    const vy = Math.abs(currentY - prevY) * 0.08;
    splitVelocity = splitVelocity * 0.86 + (vx + vy) * 0.14;

    updateDOM(currentSplit, currentY);
    updateDividerVisibility();

    if (wavePath && waveGlow && heroSection && currentSplit > 0.4 && currentSplit < 99.6) {
      const h = heroSection.offsetHeight || 680;
      const centerX = 24;
      const amplitude = Math.min(13.5, splitVelocity * 5.2);
      const stepY = 4;

      let d = `M ${centerX} 0`;
      for (let y = stepY; y <= h; y += stepY) {
        const dy = y - currentY;
        const envelope = Math.exp(-(dy * dy) / (2 * 85 * 85));
        const carrier = Math.sin(dy * 0.19 - now * 0.014);
        d += ` L ${(centerX + carrier * amplitude * envelope).toFixed(2)} ${y}`;
      }

      wavePath.setAttribute('d', d);
      waveGlow.setAttribute('d', d);
      waveGlow.style.opacity = amplitude > 0.25 ? Math.min(0.85, amplitude / 8).toFixed(2) : '0';
    }
  }

  if (heroSection) Site.loop(heroSection, tick);
  else updateDOM(currentSplit, currentY);
})();

/* --------------------------------------------------------------------------
   Latar glyph ASCII di layer gelap hero
   -------------------------------------------------------------------------- */
(function initHeroMatrix() {
  const canvas = document.getElementById('heroMatrixCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const size = Site.fitCanvas(canvas, { fallbackW: 600, fallbackH: 500 });
  const glyphs = ['·', ':', '+', '~', '0', '1', '¤'];
  const hot = Site.accent(0.55);
  const cool = 'rgba(138, 140, 136, 0.25)';

  Site.loop(canvas, (t) => {
    const { w, h } = size;
    ctx.clearRect(0, 0, w, h);
    ctx.font = '11px "IBM Plex Mono", monospace';

    const spacing = 26;
    for (let y = 20; y < h; y += spacing) {
      for (let x = 20; x < w; x += spacing) {
        const n = Math.sin(x * 0.015 + t * 0.0012) * Math.cos(y * 0.015 - t * 0.001);
        if (n > 0.28) {
          const idx = Math.floor(((n + 1) / 2) * glyphs.length) % glyphs.length;
          ctx.fillStyle = n > 0.65 ? hot : cool;
          ctx.fillText(glyphs[idx], x, y);
        }
      }
    }
  });
})();
