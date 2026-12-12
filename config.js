/* ==========================================================================
   config.js — semua konten situs ada di sini.
   Edit teks, proyek, logbook, dan tautan sosial cukup di file ini.
   ========================================================================== */
const SITE_CONFIG = {
  profile: {
    name: 'Feodi Iswha Widi',
    handle: '@peodyepod',
    domain: 'peodyepod.my.id',
    qth: 'Pati, Indonesia',
    gridSquare: 'OI53',
    university: 'Universitas Muhammadiyah Surakarta',
    major: 'Teknik Informatika',
    telegramHandle: 'peodyepod'
  },

  /* Konsol sinyal RF. `azimuth` (derajat dari utara) menggerakkan plot polar. */
  signalPresets: {
    uhf: {
      tabLabel: '433.920 MHz · UHF 70CM LAB',
      title: 'MODE: UHF 70CM TELEMETRY · QTH PATI OI53',
      meta: 'FREQ: 433.920 MHz · SNR: +22.6 dB · ANT: FLOWERPOT / YAGI',
      bearing: 'AZ 180° · UHF 70CM',
      azimuth: 180,
      toneBase: 2100,
      lines: [
        '[UTC+7] UHF 70CM MONITOR LOCKED — 433.920 MHZ ISM / AMATEUR',
        '[RX   ] QUANSHENG UV-K5 (F4HWN) + RG-58 FLOWERPOT / YAGI',
        '[SPEC ] CARRIER BURST DETECTED · DEV +/- 2.5 KHZ · RSSI -74 DBM',
        '[TELEM] QTH PATI (OI53) · FIELD LINK & REPEATER UPLINK CHECK',
        '[LOG  ] FRAME CAPTURED: UHF_433920_PATI_OI53_TELEMETRY.BIN'
      ]
    },
    sstv: {
      tabLabel: '145.825 MHz · LAPAN-IO86 SSTV',
      title: 'MODE: SSTV ROBOT36 · LAPAN-IO86 DOWNLINK',
      meta: 'FREQ: 145.825 MHz · SNR: +18.4 dB · ANT: 5-EL YAGI',
      bearing: 'AZ 214° · EL 48°',
      azimuth: 214,
      toneBase: 1900,
      lines: [
        '[UTC+7] AOS LAPAN-A2 / ORARI (IO-86) — MAX ELEVATION 52°',
        '[RX   ] QUANSHENG UV-K5 (F4HWN) + DIRECTIONAL YAGI VHF',
        '[SYNC ] VIS CODE 08 DETECTED -> ROBOT 36 COLOR MODE',
        '[LINE ] DECODING SCANLINE 184/240 ... SYNC PULSE LOCKED',
        '[SAVE ] FRAME BUFFER SAVED: IO86_SSTV_PATI_OI53_PASS.PNG'
      ]
    },
    acars: {
      tabLabel: '131.550 MHz · ACARS RX',
      title: 'MODE: ACARS VHF AIRBAND · MSK 2400 BPS',
      meta: 'FREQ: 131.550 MHz · SNR: +21.0 dB · FL360 OVER JAVA SEA',
      bearing: 'AZ 112° · DIST 58 KM',
      azimuth: 112,
      toneBase: 2400,
      lines: [
        '[UTC+7] ACARS FRAME RECEIVED — CHANNEL 131.550 MHZ AM',
        '[ADDR ] AIRCRAFT REG: PK-G** | FLIGHT: GIA*** | LABEL: H1',
        '[POS  ] LAT -06.7487 LON 111.0379 | ALT 36,000 FT | MACH 0.82',
        '[TELEM] WIND 265/42KT · SAT -46C · FUEL REM 14.2T',
        '[CRC  ] CHECKSUM VALID (0 ERRORS) — LOGGED TO LOCAL DB'
      ]
    },
    aprs: {
      tabLabel: '144.390 MHz · APRS',
      title: 'MODE: APRS AX.25 PACKET · AFSK 1200 BAUD',
      meta: 'FREQ: 144.390 MHz · WIDE1-1,WIDE2-1 · DIGIPEATER RX',
      bearing: 'AZ 085° · VHF 2M',
      azimuth: 85,
      toneBase: 1200,
      lines: [
        '[UTC+7] AX.25 UI FRAME DECODED ON 144.390 MHZ',
        '[PATH ] PEODYEPOD-7>APRS,WIDE1-1,WIDE2-1:!/0644.92S/11102.27E[',
        '[WX   ] PATI QTH (OI53) · TEMP 29C · HUM 76% · BARO 1011 HPA',
        '[MSG  ] STATUS: PORTABLE VHF/UHF FIELD TEST — 73!',
        '[IGATE] PACKET VERIFIED & TIMESTAMPED'
      ]
    },
    digital: {
      tabLabel: '412.020 MHz · P25 / TETRA',
      title: 'MODE: DIGITAL VOICE & TRUNKING · P25 / TETRA',
      meta: 'FREQ: 412.020 MHz · C4FM / PI/4-DQPSK · DSP PIPELINE',
      bearing: 'AZ 310° · UHF 70CM',
      azimuth: 310,
      toneBase: 1650,
      lines: [
        '[UTC+7] BASEBAND DISCRIMINATOR TAP -> DSP DEMODULATOR',
        '[SYNC ] FRAME SYNC DETECTED (NAC 0x293 / MCC 510)',
        '[SLOT ] TDMA TIMESLOT 1..4 BURST STRUCTURE LOCKED',
        '[BER  ] BIT ERROR RATE: 0.14% — CLEAN CONSTELLATION',
        '[INFO ] METADATA & CHANNEL ACTIVITY LOGGED'
      ]
    }
  },

  /* Proyek lapangan. `hiddenInMainGrid: true` = hanya muncul lewat tombol/pencarian. */
  fieldProjects: [
    {
      id: 'repeater',
      title: 'Emergency VHF/UHF Repeater',
      subtitle: 'Portable duplex relay station engineered for rapid off-grid communications.',
      tag: 'REPEATER.PEODYEPOD.MY.ID ↗',
      freq: '145.000 / 435.000 MHz',
      artType: 'repeater',
      specs: [
        'Arsitektur cross-band & duplex VHF/UHF portabel untuk skenario komunikasi darurat.',
        'Antarmuka kontrol RX-to-TX (COR/VOX) dengan proteksi time-out timer (TOT).',
        'Catu daya baterai DC lapangan untuk operasi mandiri tanpa listrik PLN.'
      ]
    },
    {
      id: 'digital-lab',
      title: 'Digital Voice & Packet Lab',
      subtitle: 'APRS position beaconing, Project 25 (P25), and TETRA digital signal decoding.',
      tag: 'DIGITAL.PEODYEPOD.MY.ID ↗',
      freq: '144.390 / 412.020 MHz',
      artType: 'digital',
      specs: [
        'Dekode paket posisi APRS AX.25 1200 baud menggunakan audio baseband transceiver.',
        'Analisis struktur frame digital APCO P25 dan modulasi TDMA TETRA.',
        'Integrasi jalur audio HT ke perangkat lunak pemrosesan sinyal digital.'
      ]
    },
    {
      id: 'flowerpot',
      title: 'VHF/UHF Flowerpot Antenna',
      subtitle: 'Coaxial collinear Flowerpot antenna built from RG-58 coax for low-SWR portable ops.',
      tag: 'ANTENNA.PEODYEPOD.MY.ID ↗',
      freq: '144.000 — 435.000 MHz',
      artType: 'flowerpot',
      specs: [
        'Konstruksi antena omnidirectional berbahan kabel coaxial RG-58 dan choke balun lilit.',
        'Perhitungan faktor kecepatan (velocity factor) dielektrik untuk resonansi presisi.',
        'Ringan, tahan cuaca di dalam pipa PVC, dan mudah dibawa saat kegiatan lapangan.'
      ]
    },
    {
      id: 'spectrum-fm',
      title: 'FM Transmitter & Spectrum Monitor',
      subtitle: 'RF modulation fundamentals, harmonics filtering, and wide-band frequency monitoring.',
      tag: 'SPECTRUM.PEODYEPOD.MY.ID ↗',
      freq: '88.000 — 470.000 MHz',
      artType: 'spectrum',
      specs: [
        'Pemahaman blok osilator, buffer, dan penguat daya pada pemancar radio FM.',
        'Monitoring spektrum frekuensi secara real-time untuk analisis lebar pita dan deviasi.',
        'Identifikasi karakteristik sinyal analog maupun digital di pita VHF dan UHF.'
      ]
    },
    {
      id: 'sat-sstv',
      title: 'LAPAN-IO86 & SSTV Decode',
      subtitle: 'Orbital pass tracking and slow-scan television image decoding using HT + directional Yagi.',
      tag: 'SAT.PEODYEPOD.MY.ID ↗',
      freq: '145.825 MHz Downlink',
      artType: 'satellite',
      hiddenInMainGrid: true,
      specs: [
        'Pelacakan jadwal lintasan satelit LAPAN-A2 / ORARI (IO-86) di atas koordinat Surakarta.',
        'Pengarahan antena Yagi secara manual mengikuti perubahan sudut elevasi dan azimut.',
        'Dekode sinyal audio downlink menjadi gambar SSTV secara langsung.'
      ]
    },
    {
      id: 'acars-rx',
      title: 'ACARS Live Airband RX',
      subtitle: 'Direct VHF reception and live decoding of aircraft telemetry & position messages.',
      tag: 'ACARS.PEODYEPOD.MY.ID ↗',
      freq: '131.550 / 131.725 MHz',
      artType: 'acars',
      hiddenInMainGrid: true,
      specs: [
        'Penerimaan sinyal data VHF airband pesawat komersial yang melintas di udara.',
        'Dekode frame pesan ACARS termasuk nomor penerbangan, ketinggian, dan laporan posisi.',
        'Pencatatan log telemetri penerbangan secara real-time.'
      ]
    }
  ],

  labs: [
    {
      id: 'lab-uvk5',
      category: 'FIRMWARE · MOD',
      year: '2026',
      title: 'UV-K5 Firmware Matrix',
      summary: 'Perbandingan fitur F4HWN, IJV Radio, dan Dondji untuk spectrum analyzer & S-meter.',
      details: 'Dokumentasi prosedur backup EEPROM kalibrasi bawaan Quansheng UV-K5 sebelum melakukan flashing firmware open-source F4HWN, IJV Radio, maupun Dondji agar sensitivitas penerima tetap terjaga.'
    },
    {
      id: 'lab-calc',
      category: 'ANTENNA · TOOL',
      year: '2026',
      title: 'Yagi & Flowerpot Calc',
      summary: 'Kalkulator panjang elemen antena Flowerpot coaxial dan Yagi directional VHF/UHF.',
      details: 'Perhitungan cepat panjang radiator atas, sleeve bawah, jumlah lilitan choke balun RG-58 untuk antena Flowerpot, serta jarak antar elemen reflektor-driven-director pada antena Yagi.'
    },
    {
      id: 'lab-domain',
      category: 'INFRASTRUCTURE · WEB',
      year: '2026',
      title: 'peodyepod.my.id',
      summary: 'Arsitektur hosting statis tanpa bloat di GitHub Pages dengan DNS & SSL Cloudflare.',
      details: 'Website personal Feodi Iswha Widi yang dirancang dengan zero-framework bloat, tipografi editorial, dan rendering Canvas 60fps.'
    }
  ],

  logbook: [
    {
      id: 'log-io86',
      date: '11 DEC 2026',
      title: 'Menangkap Citra SSTV dari Satelit LAPAN-IO86 dengan HT & Antena Yagi',
      summary: 'Catatan lapangan menghitung sudut elevasi lintasan, mengatasi efek Doppler, dan mendekode audio SSTV secara bersih.',
      readTime: '4 MIN READ',
      content: [
        'Mendengarkan dan mendekode transmisi dari satelit radio amatir seperti LAPAN-IO86 membutuhkan persiapan waktu lintasan (AOS hingga LOS) yang presisi serta antena pengarah yang tepat.',
        'Dengan menggabungkan Handheld Transceiver (HT) dan antena Yagi VHF/UHF buatan sendiri di QTH Pati (OI53), arah polarisasi antena dapat diputar mengikuti rotasi satelit di orbit rendah (LEO) untuk meminimalkan fading sinyal.',
        'Audio downlink kemudian dialirkan ke dekoder SSTV sehingga garis demi garis citra dari luar angkasa tersusun utuh tanpa kehilangan sinkronisasi.'
      ]
    },
    {
      id: 'log-uvk5',
      date: '28 NOV 2026',
      title: 'Eksplorasi Firmware Open-Source Quansheng UV-K5: F4HWN, IJV Radio & Dondji',
      summary: 'Membuka potensi tersembunyi transceiver terjangkau dengan spectrum analyzer real-time dan pengaturan modulasi presisi.',
      readTime: '5 MIN READ',
      content: [
        'Quansheng UV-K5 menjadi platform eksperimen populer di kalangan pegiat radio amatir karena arsitektur mikrokontrolernya mendukung pembaruan firmware kustom.',
        'Langkah paling krusial sebelum melakukan flashing adalah mencadangkan file kalibrasi EEPROM bawaan pabrik. Setelah aman, firmware seperti F4HWN, IJV Radio, dan Dondji menghadirkan tampilan spektrum real-time, S-meter yang jauh lebih akurat, serta fleksibilitas mode penerimaan.'
      ]
    },
    {
      id: 'log-flowerpot',
      date: '14 NOV 2026',
      title: 'Merakit Antena Flowerpot VHF/UHF Darurat dari Kabel Coaxial RG-58',
      summary: 'Solusi antena omnidirectional ringan, murah, dan ber-SWR rendah untuk stasiun lapangan maupun repeater darurat.',
      readTime: '3 MIN READ',
      content: [
        'Antena Flowerpot (coaxial dipole dengan RF choke) sangat andal untuk operasi darurat VHF/UHF karena tidak membutuhkan radial tambahan dan dapat dimasukkan ke dalam pipa PVC.',
        'Kunci keberhasilannya terletak pada pemotongan bagian konduktor tengah, pengupasan lapisan luar sesuai velocity factor kabel RG-58, serta pembuatan lilitan choke yang mencegah arus balik RF pada jalur feedline.'
      ]
    }
  ],

  /* Tautan sosial. Entri dengan `palette` ikut muncul di pencarian (Ctrl+K). */
  socials: [
    { name: 'INSTAGRAM', handle: '@peodyepod', url: 'https://instagram.com/peodyepod',
      palette: { title: 'Instagram', tag: '@PEODYEPOD · RADIO LOG', keywords: 'instagram social ig foto' } },
    { name: 'THREADS', handle: '@peodyepod', url: 'https://threads.net/@peodyepod',
      palette: { title: 'Threads', tag: '@PEODYEPOD · NOTES', keywords: 'threads social meta' } },
    { name: 'TELEGRAM', handle: '@peodyepod', url: 'https://t.me/peodyepod' },
    { name: 'X', handle: '@peodyepod', url: 'https://x.com/peodyepod',
      palette: { title: 'X / Twitter', tag: '@PEODYEPOD · FEED', keywords: 'x twitter social' } },
    { name: 'FACEBOOK', handle: '@peodyepod', url: 'https://facebook.com/peodyepod',
      palette: { title: 'Facebook', tag: '@PEODYEPOD · PROFILE', keywords: 'facebook fb social' } },
    { name: 'SPOTIFY', handle: '@peodyepod', url: 'https://open.spotify.com/user/peodyepod',
      palette: { title: 'Spotify', tag: '@PEODYEPOD · PLAYLISTS', keywords: 'spotify music audio' } }
  ],

  /* Command palette (tekan / atau Ctrl+K). Tautan sosial disisipkan otomatis dari `socials`. */
  commandPalette: {
    actions: [
      { title: 'Tune RF Telemetry Console', tag: 'INTERACTIVE · VHF/UHF/SAT', keywords: 'console waterfall sstv acars aprs p25 tetra frequency radio', action: { type: 'goto', target: '#signals' } },
      { title: 'Message on Telegram', tag: '@PEODYEPOD · DIRECT', keywords: 'telegram chat contact qso message', external: true, action: { type: 'message' } }
    ],
    pages: [
      { title: 'Home', tag: 'FEODI ISWHA WIDI · SPLIT HERO', keywords: 'home top hero peodyepod', action: { type: 'goto', target: '#top' } },
      { title: 'Work · Field Builds', tag: 'REPEATER · ANTENNA · DIGITAL', keywords: 'work projects field builds hardware', action: { type: 'goto', target: '#work' } },
      { title: 'Lab · Firmware & Tools', tag: 'UV-K5 · YAGI & FLOWERPOT CALC', keywords: 'lab experiments firmware matrix', action: { type: 'goto', target: '#labs' } },
      { title: 'Logbook', tag: 'FIELD NOTES & OBSERVATIONS', keywords: 'logbook writing articles notes', action: { type: 'goto', target: '#logbook' } },
      { title: 'About & Specs', tag: 'INFORMATICS UMS · PATI (OI53)', keywords: 'about biodata ums pati surakarta mahasiswa', action: { type: 'goto', target: '#about' } }
    ],
    projects: [
      { title: 'Quansheng UV-K5 Firmware Mod', tag: 'F4HWN · IJV · DONDJI', keywords: 'quansheng uvk5 uv-k5 firmware mod open source eeprom', action: { type: 'log', id: 'log-uvk5' } },
      { title: 'LAPAN-IO86 & SSTV Decode', tag: '145.825 MHZ · YAGI', keywords: 'lapan io86 satellite sstv yagi robot36 downlink', action: { type: 'build', id: 'sat-sstv' } },
      { title: 'ACARS RX Aircraft Telemetry', tag: '131.550 MHZ · VHF', keywords: 'acars aircraft pesawat telemetry airband rx', action: { type: 'build', id: 'acars-rx' } },
      { title: 'APRS · P25 · TETRA Digital', tag: 'PACKET & DIGITAL VOICE', keywords: 'aprs p25 tetra digital voice packet ax25', action: { type: 'build', id: 'digital-lab' } },
      { title: 'Emergency Repeater & Flowerpot', tag: 'VHF/UHF · FIELD ANTENNA', keywords: 'repeater darurat emergency flowerpot antenna rg58', action: { type: 'build', id: 'flowerpot' } },
      { title: 'FM Transmitter & Spectrum Monitor', tag: '88–470 MHZ · RF ANALYSIS', keywords: 'fm transmitter pemancar spectrum monitoring frekuensi', action: { type: 'build', id: 'spectrum-fm' } }
    ]
  }
};
