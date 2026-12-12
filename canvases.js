/* ==========================================================================
   canvases.js — visual canvas bagian konten:
   topo-wave ASCII, waterfall audio, dan plot polar azimuth.
   Semuanya berhenti otomatis saat di luar layar (lihat Site.loop).
   ========================================================================== */

/* --------------------------------------------------------------------------
   Section 01: gelombang topografi ASCII
   -------------------------------------------------------------------------- */
(function initTopoWave() {
  const canvas = document.getElementById('topoWaveCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const size = Site.fitCanvas(canvas, { fallbackW: 1200, fallbackH: 280 });
  const chars = ['.', ':', '-', '=', '+', '*', '#', '%', '@'];
  const CELL = 11;
  const ROWS = 24;

  // Warna dihitung sekali (alpha bergantung kedalaman, jadi tabel 24 level)
  const hot = Array.from({ length: ROWS }, (_, r) => Site.accent(0.45 + (r / ROWS) * 0.55));
  const cool = Array.from({ length: ROWS }, (_, r) => `rgba(243, 242, 238, ${0.14 + (r / ROWS) * 0.45})`);

  Site.loop(canvas, (now) => {
    const { w, h } = size;
    const time = now * 0.0015;

    ctx.fillStyle = '#090A09';
    ctx.fillRect(0, 0, w, h);
    ctx.font = `${CELL}px "IBM Plex Mono", monospace`;

    const cols = Math.floor(w / CELL);
    for (let r = 0; r < ROWS; r++) {
      const depth = r / ROWS;
      const baseY = h * 0.22 + depth * (h * 0.68);
      for (let c = 0; c < cols; c++) {
        const nx = (c / cols) * 7.5;
        const wave1 = Math.sin(nx + time + depth * 3.2) * 24;
        const wave2 = Math.cos(nx * 1.9 - time * 1.3 + depth * 2.1) * 14;
        const envelope = Math.sin((c / cols) * Math.PI);
        const y = baseY + (wave1 + wave2) * envelope;

        const energy = Math.min(1, Math.max(0, (wave1 + wave2 + 38) / 76));
        ctx.fillStyle = energy > 0.62 ? hot[r] : cool[r];
        ctx.fillText(chars[Math.floor(energy * (chars.length - 1))], c * CELL, y);
      }
    }
  });
})();

/* --------------------------------------------------------------------------
   Section 02: waterfall audio baseband
   Resolusi 1x sengaja dipertahankan (tampilan piksel); scroll memakai
   drawImage sendiri, bukan getImageData tiap frame.
   -------------------------------------------------------------------------- */
(function initWaterfall() {
  const canvas = document.getElementById('waterfallCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const size = Site.fitCanvas(canvas, { fallbackW: 500, fallbackH: 96, dpr: false });

  const strong = Site.accent();
  const medium = Site.accent(null, 0.48);
  const floor = '#111312';
  const presets = SITE_CONFIG.signalPresets;

  Site.loop(canvas, (now) => {
    const { w, h } = size;
    const preset = presets[Site.state.signalKey];
    const centerRatio = (preset.toneBase - 600) / 2400;

    // Geser seluruh isi 2px ke bawah, lalu gambar baris baru di atas
    ctx.drawImage(canvas, 0, 0, w, h - 2, 0, 2, w, h - 2);

    const jitter = Math.sin(now * 0.006) * 0.04;
    for (let x = 0; x < w; x += 3) {
      const dist = Math.abs(x / w - (centerRatio + jitter));
      const carrier = Math.max(0, 1 - dist * 16);
      const intensity = Math.min(1, carrier + Math.random() * 0.1);

      ctx.fillStyle = intensity > 0.65 ? strong : intensity > 0.32 ? medium : floor;
      ctx.fillRect(x, 0, 3, 2);
    }
  });
})();

/* --------------------------------------------------------------------------
   Section 02: plot polar azimuth. Sudut mengikuti preset sinyal aktif.
   -------------------------------------------------------------------------- */
(function initPolarPlot() {
  const canvas = document.getElementById('polarCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const size = Site.fitCanvas(canvas, { fallbackW: 280, fallbackH: 240 });
  const presets = SITE_CONFIG.signalPresets;

  const beamFill = Site.accent(0.16);
  const satFill = Site.accent();
  const RADIUS = 88;

  let az = presets[Site.state.signalKey].azimuth;

  Site.loop(canvas, (now) => {
    const { w, h } = size;
    const cx = w / 2;
    const cy = h / 2;
    const t = now * 0.0012;

    // Putar azimuth lewat jalur terpendek menuju target
    const target = presets[Site.state.signalKey].azimuth;
    const delta = ((target - az + 540) % 360) - 180;
    az = (az + delta * 0.08 + 360) % 360;

    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = '#232523';
    ctx.lineWidth = 1;
    [0.33, 0.66, 1].forEach(scale => {
      ctx.beginPath();
      ctx.arc(cx, cy, RADIUS * scale, 0, Math.PI * 2);
      ctx.stroke();
    });

    ctx.beginPath();
    ctx.moveTo(cx - RADIUS - 8, cy);
    ctx.lineTo(cx + RADIUS + 8, cy);
    ctx.moveTo(cx, cy - RADIUS - 8);
    ctx.lineTo(cx, cy + RADIUS + 8);
    ctx.stroke();

    ctx.fillStyle = '#8A8C88';
    ctx.font = '10px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('N', cx, cy - RADIUS - 11);
    ctx.fillText('S', cx, cy + RADIUS + 18);
    ctx.fillText('W', cx - RADIUS - 14, cy + 3);
    ctx.fillText('E', cx + RADIUS + 14, cy + 3);

    // Titik-titik "globe" berputar
    for (let lat = -2; lat <= 2; lat++) {
      const latY = cy + (lat / 3) * RADIUS * 0.85;
      const rx = Math.sqrt(Math.max(0, RADIUS * RADIUS - Math.pow((lat / 3) * RADIUS * 0.85, 2)));
      for (let a = 0; a < Math.PI * 2; a += 0.25) {
        ctx.fillStyle = Math.sin(a + t) > 0 ? 'rgba(243,242,238,0.45)' : 'rgba(138,140,136,0.16)';
        ctx.fillRect(cx + Math.cos(a + t) * rx, latY + Math.sin(a + t) * 7, 1.8, 1.8);
      }
    }

    // Berkas antena + satelit (0° = utara = atas layar)
    const beamAngle = (az - 90) * (Math.PI / 180) + Math.sin(t * 0.8) * 0.14;
    ctx.fillStyle = beamFill;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, RADIUS, beamAngle - 0.24, beamAngle + 0.24);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = satFill;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(beamAngle) * RADIUS * 0.58, cy + Math.sin(beamAngle) * RADIUS * 0.58, 4.5, 0, Math.PI * 2);
    ctx.fill();
  });
})();
