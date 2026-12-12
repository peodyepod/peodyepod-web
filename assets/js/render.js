/* ==========================================================================
   render.js — membangun bagian konten dari SITE_CONFIG:
   tab sinyal & konsol, grid proyek, lab, logbook, dan tautan sosial.
   Klik ditangani lewat event delegation di ui.js (atribut data-*).
   ========================================================================== */
(function renderSections() {
  const { esc } = Site;
  const cfg = SITE_CONFIG;

  /* ---------------- Konsol sinyal RF ---------------- */
  const tabsEl = document.getElementById('signalTabs');
  const modeTitleEl = document.getElementById('consoleModeTitle');
  const metaEl = document.getElementById('consoleSignalMeta');
  const outputEl = document.getElementById('consoleOutput');
  const bearingEl = document.getElementById('polarBearing');

  const TAB_BASE = 'signal-tab px-4 py-3 font-mono text-[11px] tracking-wider uppercase transition-colors cursor-pointer';
  const TAB_ON = ['bg-accent', 'text-[#0D0E0D]', 'font-semibold'];
  const TAB_OFF = ['text-muted', 'hover:text-current'];

  const presetKeys = Object.keys(cfg.signalPresets);

  if (tabsEl) {
    tabsEl.setAttribute('role', 'tablist');
    tabsEl.innerHTML = presetKeys.map((key, i) => `
      <button type="button" role="tab" data-freq="${esc(key)}" class="${TAB_BASE} ${i < presetKeys.length - 1 ? 'border-r border-hairline' : ''}">
        ${esc(cfg.signalPresets[key].tabLabel)}
      </button>
    `).join('');
  }

  function setSignalMode(key) {
    const preset = cfg.signalPresets[key];
    if (!preset) return;
    Site.state.signalKey = key;

    if (modeTitleEl) modeTitleEl.textContent = preset.title;
    if (metaEl) metaEl.textContent = preset.meta;
    if (bearingEl) bearingEl.textContent = preset.bearing;
    if (outputEl) outputEl.textContent = preset.lines.join('\n');

    document.querySelectorAll('.signal-tab').forEach(tab => {
      const on = tab.dataset.freq === key;
      tab.classList.remove(...(on ? TAB_OFF : TAB_ON));
      tab.classList.add(...(on ? TAB_ON : TAB_OFF));
      tab.setAttribute('aria-selected', String(on));
    });
  }

  if (tabsEl) {
    tabsEl.addEventListener('click', (e) => {
      const tab = e.target.closest('.signal-tab');
      if (tab) setSignalMode(tab.dataset.freq);
    });
  }
  setSignalMode(Site.state.signalKey);

  /* ---------------- Field work (grid proyek) ---------------- */
  const fieldWorkGrid = document.getElementById('fieldWorkGrid');
  if (fieldWorkGrid) {
    fieldWorkGrid.innerHTML = cfg.fieldProjects
      .filter(p => !p.hiddenInMainGrid)
      .map((proj, idx) => `
        <article data-build="${esc(proj.id)}" role="button" tabindex="0" aria-label="${esc(proj.title)}"
                 class="group cursor-pointer ${idx % 2 === 1 ? 'md:mt-10' : ''}">
          <div class="w-full aspect-[16/9] rounded-lg overflow-hidden border border-hairline bg-[#111211] group-hover:border-accent transition-colors">
            ${createTechnicalArtworkSVG(proj.artType, proj.freq)}
          </div>
          <div class="mt-4 flex items-center justify-between gap-2 font-mono text-[10px] tracking-widest uppercase text-muted">
            <span>${esc(proj.tag)}</span>
            <span>${esc(proj.freq)}</span>
          </div>
          <h3 class="text-xl sm:text-2xl font-bold tracking-tight mt-1.5 group-hover:text-accent transition-colors">
            ${esc(proj.title)}
          </h3>
          <p class="text-sm text-muted leading-relaxed mt-1.5 max-w-lg">
            ${esc(proj.subtitle)}
          </p>
        </article>
      `).join('');
  }

  /* ---------------- Labs ---------------- */
  const labsGrid = document.getElementById('labsGrid');
  if (labsGrid) {
    labsGrid.innerHTML = cfg.labs.map(lab => `
      <article data-lab="${esc(lab.id)}" role="button" tabindex="0" aria-label="${esc(lab.title)}"
               class="card-panel border border-hairline hover:border-accent rounded-lg p-6 transition-colors cursor-pointer group flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between font-mono text-[10px] tracking-widest uppercase text-muted mb-4">
            <span class="text-accent">${esc(lab.category)}</span>
            <span>${esc(lab.year)}</span>
          </div>
          <h3 class="text-xl font-bold tracking-tight group-hover:text-accent transition-colors">
            ${esc(lab.title)} →
          </h3>
          <p class="text-sm text-muted leading-relaxed mt-2.5">
            ${esc(lab.summary)}
          </p>
        </div>
        <div class="mt-6 pt-4 border-t border-hairline font-mono text-[10px] tracking-widest uppercase text-muted">
          OPEN LAB SPEC
        </div>
      </article>
    `).join('');
  }

  /* ---------------- Logbook ---------------- */
  const logbookList = document.getElementById('logbookList');
  if (logbookList) {
    logbookList.innerHTML = cfg.logbook.map(entry => `
      <article data-log="${esc(entry.id)}" role="button" tabindex="0" aria-label="${esc(entry.title)}"
               class="row-hover py-6 border-b border-hairline grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline px-2 -mx-2 rounded cursor-pointer group">
        <div class="md:col-span-2 font-mono text-[11px] tracking-wider uppercase text-muted">
          ${esc(entry.date)}
        </div>
        <div class="md:col-span-8">
          <h3 class="text-lg sm:text-xl font-bold tracking-tight group-hover:text-accent transition-colors">
            ${esc(entry.title)}
          </h3>
          <p class="text-xs sm:text-sm text-muted mt-1 leading-relaxed">
            ${esc(entry.summary)}
          </p>
        </div>
        <div class="md:col-span-2 md:text-right font-mono text-[11px] tracking-wider uppercase text-muted">
          ${esc(entry.readTime)}
        </div>
      </article>
    `).join('');
  }

  /* ---------------- Sosial media ---------------- */
  const socialsList = document.getElementById('socialsList');
  if (socialsList) {
    socialsList.innerHTML = cfg.socials.map(soc => `
      <a href="${esc(soc.url)}" target="_blank" rel="noopener noreferrer"
         class="py-4 border-b border-hairline flex items-center justify-between group hover:text-accent transition-colors">
        <div class="flex items-center gap-4">
          <span class="font-mono text-xs tracking-widest uppercase font-semibold">${esc(soc.name)}</span>
          <span class="font-mono text-xs text-muted">(${esc(soc.handle)})</span>
        </div>
        <span class="font-mono text-sm text-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true">↗</span>
      </a>
    `).join('');
  }
})();
