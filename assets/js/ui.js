/* ==========================================================================
   ui.js — modal (detail, pesan), command palette (Ctrl+K atau /),
   salin handle, dan pintasan keyboard.
   ========================================================================== */
(function initUI() {
  const { esc } = Site;
  const cfg = SITE_CONFIG;

  /* --------------------------------------------------------------------
     Modal: buka/tutup, kunci scroll, fokus kembali ke pemicu, jebakan Tab
     -------------------------------------------------------------------- */
  const FOCUSABLE = 'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])';
  const modals = [];

  function createModal(el, initialFocusSelector) {
    let opener = null;
    const modal = {
      el,
      isOpen: () => !el.classList.contains('hidden'),
      open() {
        opener = document.activeElement;
        el.classList.remove('hidden');
        document.body.classList.add('modal-open');
        const target = (initialFocusSelector && el.querySelector(initialFocusSelector)) || el.querySelector(FOCUSABLE);
        setTimeout(() => target && target.focus(), 20);
      },
      close() {
        if (!modal.isOpen()) return;
        el.classList.add('hidden');
        if (!modals.some(m => m.isOpen())) document.body.classList.remove('modal-open');
        if (opener && typeof opener.focus === 'function' && document.contains(opener)) opener.focus();
      }
    };

    el.addEventListener('click', (e) => { if (e.target === el) modal.close(); });
    el.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const items = [...el.querySelectorAll(FOCUSABLE)].filter(n => n.offsetParent !== null);
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    modals.push(modal);
    return modal;
  }

  const detail = createModal(document.getElementById('detailModal'), '#closeDetailBtn');
  const message = createModal(document.getElementById('messageModal'), '#msgName');
  const search = createModal(document.getElementById('searchModal'), '#searchInput');

  document.getElementById('closeDetailBtn').addEventListener('click', detail.close);
  document.getElementById('closeMessageBtn').addEventListener('click', message.close);
  document.getElementById('closeSearchBtn').addEventListener('click', search.close);

  /* --------------------------------------------------------------------
     Modal detail (proyek / lab / logbook)
     -------------------------------------------------------------------- */
  const detailEyebrow = document.getElementById('detailEyebrow');
  const detailTitle = document.getElementById('detailTitle');
  const detailBody = document.getElementById('detailBody');

  function openBuildModal(id) {
    const item = cfg.fieldProjects.find(p => p.id === id);
    if (!item) return;
    detailEyebrow.textContent = `FIELD BUILD · ${item.freq}`;
    detailTitle.textContent = item.title;
    detailBody.innerHTML = `
      <p class="text-[#F3F2EE] font-medium">${esc(item.subtitle)}</p>
      <div class="border border-[#232523] rounded-lg p-4 bg-[#0D0E0D] space-y-2.5">
        <p class="font-mono text-[10px] tracking-widest uppercase text-accent">TECHNICAL SPECIFICATIONS</p>
        <ul class="space-y-2 text-xs sm:text-sm text-[#D4D3CE]">
          ${item.specs.map(s => `<li class="flex items-start gap-2.5"><span class="text-accent">•</span><span>${esc(s)}</span></li>`).join('')}
        </ul>
      </div>
    `;
    detail.open();
  }

  function openLabModal(id) {
    const lab = cfg.labs.find(l => l.id === id);
    if (!lab) return;
    detailEyebrow.textContent = `${lab.category} · ${lab.year}`;
    detailTitle.textContent = lab.title;
    detailBody.innerHTML = `
      <p class="text-[#F3F2EE] font-medium">${esc(lab.summary)}</p>
      <p class="text-[#8A8C88]">${esc(lab.details)}</p>
    `;
    detail.open();
  }

  function openLogModal(id) {
    const entry = cfg.logbook.find(e => e.id === id);
    if (!entry) return;
    detailEyebrow.textContent = `${entry.date} · ${entry.readTime}`;
    detailTitle.textContent = entry.title;
    detailBody.innerHTML = entry.content.map(p => `<p>${esc(p)}</p>`).join('');
    detail.open();
  }

  /* --------------------------------------------------------------------
     Modal pesan → Telegram
     -------------------------------------------------------------------- */
  document.getElementById('quickMessageForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('msgName').value.trim();
    const topic = document.getElementById('msgTopic').value.trim();
    const body = document.getElementById('msgBody').value.trim();
    const text = encodeURIComponent(`Halo ${cfg.profile.handle},\nDari: ${name}\nTopik: ${topic}\n\n${body}`);
    window.open(`https://t.me/${cfg.profile.telegramHandle}?text=${text}`, '_blank', 'noopener,noreferrer');
    message.close();
    e.target.reset();
  });

  /* --------------------------------------------------------------------
     Salin handle
     -------------------------------------------------------------------- */
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      const temp = document.createElement('input');
      temp.value = text;
      document.body.appendChild(temp);
      temp.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(temp);
      return ok;
    }
  }

  let toastTimer = null;
  document.getElementById('copyHandleBtn').addEventListener('click', async () => {
    const toast = document.getElementById('copyToast');
    const ok = await copyText(cfg.profile.handle);
    toast.textContent = ok ? `COPIED: ${cfg.profile.handle}` : `COPY MANUAL: ${cfg.profile.handle}`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.textContent = ''; }, 2000);
  });

  /* --------------------------------------------------------------------
     Aksi klik (event delegation) — menggantikan onclick inline
     -------------------------------------------------------------------- */
  function handleTrigger(el) {
    if (el.dataset.build) openBuildModal(el.dataset.build);
    else if (el.dataset.lab) openLabModal(el.dataset.lab);
    else if (el.dataset.log) openLogModal(el.dataset.log);
    else if (el.hasAttribute('data-open-message')) message.open();
  }
  const TRIGGER = '[data-build], [data-lab], [data-log], [data-open-message]';

  document.addEventListener('click', (e) => {
    const el = e.target.closest(TRIGGER);
    if (el) handleTrigger(el);
  });

  // Kartu berperan sebagai tombol: aktifkan dengan Enter / Spasi
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const el = e.target.closest('[role="button"]');
    if (el && el.matches(TRIGGER) && el.tagName !== 'BUTTON') {
      e.preventDefault();
      handleTrigger(el);
    }
  });

  /* --------------------------------------------------------------------
     Command palette
     -------------------------------------------------------------------- */
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  const searchCountBadge = document.getElementById('searchCountBadge');

  function navigateToSection(hash) {
    const target = document.querySelector(hash);
    if (target) target.scrollIntoView({ behavior: Site.prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  }

  const ACTION_HANDLERS = {
    goto: (a) => navigateToSection(a.target),
    build: (a) => openBuildModal(a.id),
    lab: (a) => openLabModal(a.id),
    log: (a) => openLogModal(a.id),
    message: () => message.open(),
    link: (a) => window.open(a.url, '_blank', 'noopener,noreferrer')
  };

  const socialItems = cfg.socials
    .filter(s => s.palette)
    .map(s => ({ ...s.palette, external: true, action: { type: 'link', url: s.url } }));

  const catalog = [
    ...cfg.commandPalette.actions.map(i => ({ ...i, category: 'ACTIONS' })),
    ...socialItems.map(i => ({ ...i, category: 'ACTIONS' })),
    ...cfg.commandPalette.pages.map(i => ({ ...i, category: 'PAGES' })),
    ...cfg.commandPalette.projects.map(i => ({ ...i, category: 'RF PROJECTS & LOGBOOK' }))
  ];
  const CATEGORY_ORDER = ['ACTIONS', 'PAGES', 'RF PROJECTS & LOGBOOK'];

  let filtered = [];
  let activeIndex = 0;

  const glyphFor = (item, selected) => (selected ? '↵' : item.external ? '↗' : '→');
  const glyphClass = (selected) => `font-mono text-xs shrink-0 ${selected ? 'text-accent' : 'text-[#686966]'}`;

  function renderResults(query = '') {
    const q = query.toLowerCase().trim();
    filtered = catalog.filter(item =>
      item.title.toLowerCase().includes(q) ||
      item.tag.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.keywords.toLowerCase().includes(q)
    );

    if (activeIndex >= filtered.length) activeIndex = Math.max(0, filtered.length - 1);
    searchCountBadge.textContent = `${filtered.length} ITEMS`;

    if (filtered.length === 0) {
      searchResults.innerHTML = `
        <div class="px-4 py-8 text-center font-mono text-xs text-[#686966]">
          NO RESULTS FOUND FOR "${esc(query)}"
        </div>`;
      return;
    }

    let html = '';
    CATEGORY_ORDER.forEach(cat => {
      const entries = filtered
        .map((item, idx) => ({ item, idx }))
        .filter(e => e.item.category === cat);
      if (entries.length === 0) return;

      html += `<div class="px-4 pt-3 pb-1.5 font-mono text-[10px] tracking-[0.14em] uppercase text-[#686966]">${esc(cat)}</div>`;
      entries.forEach(({ item, idx }) => {
        const selected = idx === activeIndex;
        html += `
          <button type="button" data-palette-idx="${idx}"
                  class="palette-row w-full px-4 py-2.5 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer ${selected ? 'bg-white/[0.06]' : 'hover:bg-white/[0.04]'}">
            <div class="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 min-w-0">
              <span class="text-[14px] font-semibold text-[#F3F2EE] truncate">${esc(item.title)}</span>
              <span class="font-mono text-[10px] tracking-[0.1em] uppercase text-[#686966] truncate">${esc(item.tag)}</span>
            </div>
            <span data-glyph class="${glyphClass(selected)}" aria-hidden="true">${glyphFor(item, selected)}</span>
          </button>`;
      });
    });
    searchResults.innerHTML = html;
  }

  /** Perbarui sorotan tanpa render ulang. Memakai [data-glyph] agar tidak salah sasaran. */
  function updateSelection() {
    searchResults.querySelectorAll('.palette-row').forEach(row => {
      const idx = Number(row.dataset.paletteIdx);
      const selected = idx === activeIndex;
      const glyph = row.querySelector('[data-glyph]');

      row.classList.toggle('bg-white/[0.06]', selected);
      row.classList.toggle('hover:bg-white/[0.04]', !selected);
      if (glyph) {
        glyph.textContent = glyphFor(filtered[idx], selected);
        glyph.className = glyphClass(selected);
      }
      if (selected) row.scrollIntoView({ block: 'nearest' });
    });
  }

  function executeItem(idx) {
    const chosen = filtered[idx];
    if (!chosen) return;
    search.close();
    const handler = ACTION_HANDLERS[chosen.action.type];
    if (handler) handler(chosen.action);
  }

  // Delegation untuk baris hasil
  searchResults.addEventListener('mouseover', (e) => {
    const row = e.target.closest('.palette-row');
    if (!row) return;
    const idx = Number(row.dataset.paletteIdx);
    if (idx !== activeIndex) { activeIndex = idx; updateSelection(); }
  });
  searchResults.addEventListener('click', (e) => {
    const row = e.target.closest('.palette-row');
    if (row) executeItem(Number(row.dataset.paletteIdx));
  });

  function openSearch() {
    searchInput.value = '';
    activeIndex = 0;
    renderResults('');
    search.open();
  }

  document.getElementById('openSearchBtn').addEventListener('click', openSearch);

  searchInput.addEventListener('input', (e) => {
    activeIndex = 0;
    renderResults(e.target.value);
  });

  searchInput.addEventListener('keydown', (e) => {
    if (filtered.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      activeIndex = (activeIndex + 1) % filtered.length;
      updateSelection();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      activeIndex = (activeIndex - 1 + filtered.length) % filtered.length;
      updateSelection();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      executeItem(activeIndex);
    }
  });

  /* --------------------------------------------------------------------
     Pintasan keyboard global
     -------------------------------------------------------------------- */
  window.addEventListener('keydown', (e) => {
    const tag = document.activeElement && document.activeElement.tagName;
    const typing = tag === 'INPUT' || tag === 'TEXTAREA';

    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      search.isOpen() ? search.close() : openSearch();
    } else if (e.key === '/' && !typing && !search.isOpen()) {
      e.preventDefault();
      openSearch();
    } else if (e.key === 'Escape') {
      modals.forEach(m => m.close());
    }
  });
})();
