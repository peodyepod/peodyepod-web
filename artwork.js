/* ==========================================================================
   artwork.js — ilustrasi SVG teknis untuk kartu proyek.
   Warna diambil dari CSS variable, jadi ikut berubah bila aksen diganti.
   ========================================================================== */
function createTechnicalArtworkSVG(type, freq) {
  const A = Site.accent();            // aksen
  const G = Site.cssVar('--green');   // hijau status
  const f = Site.esc(freq);
  const FONT = 'IBM Plex Mono, monospace';
  const open = '<svg class="w-full h-full" viewBox="0 0 640 360" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="640" height="360" fill="#111211"/>';

  const visuals = {
    repeater: `${open}
      <g stroke="#232523" stroke-width="1">
        <line x1="0" y1="90" x2="640" y2="90"/><line x1="0" y1="180" x2="640" y2="180"/><line x1="0" y1="270" x2="640" y2="270"/>
        <line x1="160" y1="0" x2="160" y2="360"/><line x1="320" y1="0" x2="320" y2="360"/><line x1="480" y1="0" x2="480" y2="360"/>
      </g>
      <circle cx="320" cy="145" r="44" stroke="${A}" stroke-width="2" stroke-dasharray="6 6"/>
      <circle cx="320" cy="145" r="82" stroke="${A}" stroke-width="1.2" stroke-opacity="0.45"/>
      <path d="M320 135L280 285H360L320 135Z" stroke="#F3F2EE" stroke-width="2.5"/>
      <line x1="294" y1="225" x2="346" y2="225" stroke="#F3F2EE" stroke-width="2"/>
      <rect x="34" y="30" width="210" height="28" rx="4" fill="#1B1D1C" stroke="#2D302E"/>
      <text x="48" y="48" fill="${A}" font-family="${FONT}" font-size="11" font-weight="600">DUPLEX RELAY · ${f}</text>
    </svg>`,

    digital: `${open}
      <path d="M40 210H110V130H190V250H270V130H350V210H410V115H490V250H600" stroke="${A}" stroke-width="3"/>
      <rect x="44" y="40" width="150" height="34" rx="4" fill="#1B1D1C" stroke="#2D302E"/>
      <text x="119" y="61" text-anchor="middle" fill="#F3F2EE" font-family="${FONT}" font-size="12" font-weight="600">APRS AX.25</text>
      <rect x="214" y="40" width="150" height="34" rx="4" fill="#1B1D1C" stroke="${A}"/>
      <text x="289" y="61" text-anchor="middle" fill="${A}" font-family="${FONT}" font-size="12" font-weight="600">APCO P25</text>
      <rect x="384" y="40" width="150" height="34" rx="4" fill="#1B1D1C" stroke="#2D302E"/>
      <text x="459" y="61" text-anchor="middle" fill="#F3F2EE" font-family="${FONT}" font-size="12" font-weight="600">TETRA TDMA</text>
      <text x="44" y="318" fill="#8A8C88" font-family="${FONT}" font-size="11">BASEBAND DSP PIPELINE · ${f}</text>
    </svg>`,

    flowerpot: `${open}
      <line x1="220" y1="42" x2="220" y2="318" stroke="#F3F2EE" stroke-width="4"/>
      <rect x="210" y="112" width="20" height="72" rx="3" fill="${A}"/>
      <path d="M220 220C202 220 202 236 220 236C238 236 238 252 220 252C202 252 202 268 220 268" stroke="${A}" stroke-width="3"/>
      <rect x="290" y="74" width="290" height="210" rx="6" fill="#141615" stroke="#232523"/>
      <text x="314" y="112" fill="${A}" font-family="${FONT}" font-size="12" font-weight="600">COAXIAL FLOWERPOT SPEC</text>
      <text x="314" y="144" fill="#F3F2EE" font-family="${FONT}" font-size="11">FEEDLINE   : RG-58 / 50 OHM</text>
      <text x="314" y="172" fill="#F3F2EE" font-family="${FONT}" font-size="11">CHOKE      : 9-TURN AIR COIL</text>
      <text x="314" y="200" fill="#F3F2EE" font-family="${FONT}" font-size="11">BAND       : ${f}</text>
      <text x="314" y="228" fill="${G}" font-family="${FONT}" font-size="11">SWR TARGET : &lt; 1.3 : 1</text>
    </svg>`,

    spectrum: `${open}
      <path d="M40 270L110 264L150 220L185 266L260 260L310 86L345 260L430 262L475 152L510 264L600 268" stroke="${A}" stroke-width="3"/>
      <circle cx="310" cy="86" r="6" fill="${G}"/>
      <rect x="330" y="68" width="185" height="32" rx="4" fill="#1B1D1C" stroke="#2D302E"/>
      <text x="344" y="88" fill="#F3F2EE" font-family="${FONT}" font-size="11">PEAK CARRIER · FM MOD</text>
      <text x="40" y="318" fill="#8A8C88" font-family="${FONT}" font-size="11">WIDEBAND RF MONITORING · ${f}</text>
    </svg>`
  };

  // Catatan: proyek `satellite` & `acars` tidak ditampilkan di grid utama,
  // sehingga memakai ilustrasi `repeater` sebagai cadangan (perilaku sama seperti sebelumnya).
  return visuals[type] || visuals.repeater;
}
