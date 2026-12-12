/* ==========================================================================
   preloader.js — animasi intro: gelombang piksel + ketikan "peodyepod",
   lalu terbang ke wordmark navbar. Klik logo = putar ulang. Esc = lewati.
   ========================================================================== */
(function initPreloader() {
  const preloader = document.getElementById('preloader');
  const stage = document.getElementById('preloaderStage');
  const canvas = document.getElementById('preloaderCanvas');
  const navBrand = document.getElementById('navBrandAnchor');
  if (!preloader || !canvas || !stage) {
    // Tanpa preloader, pastikan konten hero tetap tampil.
    document.body.classList.add('hero-revealed');
    return;
  }

  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const INK = '#F3F0E8';

  const FONT_5X7 = {
    p: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
    e: ['01110', '10001', '11111', '10000', '01111', '00000', '00000'],
    o: ['01110', '10001', '10001', '10001', '01110', '00000', '00000'],
    d: ['00001', '00001', '01111', '10001', '01111', '00000', '00000'],
    y: ['10001', '10001', '01111', '00001', '01110', '00000', '00000']
  };

  const word = 'peodyepod';
  const rows = 7;
  const waveCols = 15;
  const wordStartCol = 18;
  const totalCols = wordStartCol + word.length * 6 + 3;

  // Ukuran dot menyesuaikan lebar layar
  const desiredDot = Math.max(8.5, Math.min(13, window.innerWidth * 0.0115));
  const gap = desiredDot >= 10 ? 3.2 : 2.6;
  const maxCanvasW = Math.max(300, window.innerWidth - 32);
  const step = Math.min(desiredDot + gap, maxCanvasW / totalCols);
  const dotSize = Math.max(3.6, step - gap);

  const logicalW = Math.ceil(totalCols * step);
  const logicalH = Math.ceil(rows * step);

  canvas.style.width = `${logicalW}px`;
  canvas.style.height = `${logicalH}px`;
  canvas.width = logicalW * dpr;
  canvas.height = logicalH * dpr;
  ctx.scale(dpr, dpr);

  // Piksel gelombang: tiap dot terbang dari posisi acak ke posisinya
  const wavePixels = [];
  for (let c = 0; c < waveCols; c++) {
    const phase = (c / (waveCols - 1)) * Math.PI * 2;
    const centerRow = 3 - Math.sin(phase) * 2.15;
    for (let r = 0; r < rows; r++) {
      if (Math.abs(r - centerRow) <= 1.05) {
        const seed = Math.sin(c * 19.31 + r * 7.13) * 43758.5453;
        const rand1 = seed - Math.floor(seed);
        const rand2 = (seed * 1.37) - Math.floor(seed * 1.37);
        const angle = rand1 * Math.PI * 2;
        const dist = 48 + rand2 * 120;
        wavePixels.push({
          tx: c * step,
          ty: r * step,
          sx: c * step + Math.cos(angle) * dist,
          sy: r * step + Math.sin(angle) * dist,
          delay: rand1 * 0.22
        });
      }
    }
  }

  const PHASE1_END = 650;   // gelombang terbentuk
  const PHASE2_END = 2200;  // kata selesai diketik

  let startTime = performance.now();
  let animId = null;
  let state = 'running';   // running | flying | done
  let timers = [];

  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); };
  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

  function revealHeroContent() {
    document.body.classList.add('hero-revealed');
    if (navBrand) navBrand.style.opacity = '1';
  }

  function finishImmediately() {
    if (animId) cancelAnimationFrame(animId);
    clearTimers();
    state = 'done';
    preloader.style.transition = 'opacity 0.25s ease';
    preloader.style.opacity = '0';
    preloader.style.pointerEvents = 'none';
    revealHeroContent();
    later(() => { if (state === 'done') preloader.style.display = 'none'; }, 260);
  }

  function triggerFlyToNavbar() {
    if (state !== 'running') return;
    state = 'flying';

    const stageRect = stage.getBoundingClientRect();
    const targetRect = navBrand ? navBrand.getBoundingClientRect() : { left: 24, top: 14, width: 112, height: 20 };

    const targetScale = Math.max(0.14, Math.min(0.38, (targetRect.height * 0.85) / stageRect.height));
    const dx = targetRect.left - stageRect.left;
    const dy = (targetRect.top + (targetRect.height - stageRect.height * targetScale) / 2) - stageRect.top;

    stage.style.transition = 'transform 0.68s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease 0.35s';
    stage.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${targetScale})`;
    stage.style.opacity = '0';

    preloader.style.transition = 'background-color 0.62s ease, opacity 0.45s ease 0.32s';
    preloader.style.backgroundColor = 'rgba(12, 14, 13, 0)';
    preloader.style.opacity = '0';
    preloader.style.pointerEvents = 'none';

    later(revealHeroContent, 280);
    later(() => {
      state = 'done';
      preloader.style.display = 'none';
    }, 760);
  }

  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  function renderPreloader(now) {
    if (state !== 'running') return;
    const elapsed = now - startTime;

    ctx.clearRect(0, 0, logicalW, logicalH);

    const p1Raw = Math.min(1, elapsed / PHASE1_END);
    ctx.fillStyle = INK;
    for (const px of wavePixels) {
      const localT = Math.max(0, Math.min(1, (p1Raw - px.delay) / (1 - px.delay)));
      const eased = easeOutCubic(localT);
      ctx.globalAlpha = 0.25 + 0.75 * eased;
      ctx.fillRect(
        px.sx + (px.tx - px.sx) * eased,
        px.sy + (px.ty - px.sy) * eased,
        dotSize, dotSize
      );
    }
    ctx.globalAlpha = 1;

    if (elapsed >= PHASE1_END) {
      const p2Progress = Math.min(1, (elapsed - PHASE1_END) / (PHASE2_END - PHASE1_END));
      const typedCount = Math.min(word.length, Math.floor(p2Progress * (word.length + 0.6)));

      for (let i = 0; i < typedCount; i++) {
        const glyph = FONT_5X7[word[i]];
        const baseCol = wordStartCol + i * 6;
        for (let r = 0; r < 7; r++) {
          for (let c = 0; c < 5; c++) {
            if (glyph[r][c] === '1') {
              ctx.fillRect((baseCol + c) * step, r * step, dotSize, dotSize);
            }
          }
        }
      }

      const cursorCol = wordStartCol + typedCount * 6;
      const blinkOn = typedCount < word.length || Math.floor(elapsed / 140) % 2 === 0;
      if (blinkOn) {
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < 2; c++) {
            ctx.fillRect((cursorCol + c) * step, r * step, dotSize, dotSize);
          }
        }
      }
    }

    if (elapsed >= PHASE2_END) {
      triggerFlyToNavbar();
      return;
    }
    animId = requestAnimationFrame(renderPreloader);
  }

  window.replayIntroAnimation = function replayIntroAnimation() {
    if (Site.prefersReducedMotion()) return;
    if (animId) cancelAnimationFrame(animId);
    clearTimers();
    state = 'running';
    document.body.classList.remove('hero-revealed');
    if (navBrand) navBrand.style.opacity = '0';

    stage.style.transition = 'none';
    stage.style.transform = 'translate3d(0px, 0px, 0) scale(1)';
    stage.style.opacity = '1';

    preloader.style.transition = 'none';
    preloader.style.backgroundColor = '#0C0E0D';
    preloader.style.opacity = '1';
    preloader.style.pointerEvents = 'auto';
    preloader.style.display = 'flex';

    startTime = performance.now();
    animId = requestAnimationFrame(renderPreloader);
  };

  if (navBrand) {
    navBrand.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.replayIntroAnimation();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state !== 'done') finishImmediately();
  });

  // Mulai
  if (Site.prefersReducedMotion()) {
    finishImmediately();
  } else {
    if (navBrand) navBrand.style.opacity = '0';
    animId = requestAnimationFrame(renderPreloader);
  }
})();
