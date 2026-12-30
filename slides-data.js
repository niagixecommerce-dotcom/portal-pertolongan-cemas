// Kandungan Slaid Pembentangan Pertandingan (Berpandukan Kertas Kerja Inovasi Pembangunan Portal)
window.COMPETITION_SLIDES = [
  {
    num: '01',
    tag: 'SLAID 01 / PENGENALAN PROJEK',
    type: 'cover',
    title: 'PLATFORM PEMBELAJARAN ASAS PERTOLONGAN CEMAS BERMODUL SECARA DALAM TALIAN',
    subtitle: 'Inovasi Pengajaran & Pembelajaran Digital Kendiri Bersepadu Kawalan Kompetensi, Penjanaan Sijil Automatik & Analisis Soal Selidik Masa Nyata',
    meta: [
      'Institusi: Politeknik METrO Tasek Gelugor (PMTG), JPPKK',
      'Pasukan Inovasi: Pn. Sarah Binti Mahamud | En. Mohd. Faiross Bin Ibrahim | En. Afiq Fahim Bin Md Yusof'
    ]
  },
  {
    num: '02',
    tag: 'SLAID 02 / LATAR BELAKANG & PENYATAAN MASALAH',
    type: 'cards-3',
    title: 'Penyataan Masalah Latihan Konvensional',
    lead: 'Pelaksanaan kursus asas pertolongan cemas secara bersemuka dan pengurusan rekod manual menghadapi tiga kekangan utama:',
    items: [
      {
        badge: 'MASALAH 01',
        title: 'Kekangan Masa, Ruang & Kos Cetakan',
        text: 'Jadual kuliah dan tugasan kerja yang padat menyukarkan penyertaan serentak semua pelajar dan staf, di samping kos berulang cetakan modul, kertas ujian & sijil fizikal.'
      },
      {
        badge: 'MASALAH 02',
        title: 'Tiada Pengesahan Kefahaman Berperingkat',
        text: 'Perkongsian nota atau video secara biasa tidak dapat memastikan peserta benar-benar membaca nota dan menonton video tutorial CPR/AED hingga selesai sebelum ujian.'
      },
      {
        badge: 'MASALAH 03',
        title: 'Pengurusan Rekod & Sijil Secara Manual',
        text: 'Semakan markah, pengesahan kelayakan (>=80%), serta penulisan nama pada sijil secara manual memakan masa 3 hingga 14 hari bekerja dan terdedah kepada ralat.'
      }
    ]
  },
  {
    num: '03',
    tag: 'SLAID 03 / OBJEKTIF & SKOP PEMBANGUNAN',
    type: 'cards-2',
    title: 'Objektif Projek Pembangunan Portal',
    lead: 'Sistem ini dibangunkan berpandukan empat objektif teras yang selaras dengan kertas kerja inovasi:',
    items: [
      {
        badge: 'OBJEKTIF 01',
        title: 'Pendigitalan Kurikulum Bermodul',
        text: 'Menyediakan 5 modul pembelajaran lengkap (16 slaid nota bergambar & 2 video tutorial CPR & AED) dalam format web interaktif yang responsif.'
      },
      {
        badge: 'OBJEKTIF 02',
        title: 'Kawalan Pembelajaran Berurutan (Sequential Gating)',
        text: 'Mewajibkan peserta melengkapkan bacaan nota, pemasa tontonan video (>=30s), dan lulus kuiz setiap modul (>=75%) sebelum membuka modul seterusnya.'
      },
      {
        badge: 'OBJEKTIF 03',
        title: 'Penilaian Kompetensi & Syarat Sijil (>=80%)',
        text: 'Melaksanakan Ujian Akhir berkomputer (15 soalan) dengan syarat kelayakan minimum 80% betul (12/15) bagi menjamin penguasaan teori peserta.'
      },
      {
        badge: 'OBJEKTIF 04',
        title: 'Penjanaan Sijil Automatik & Analisis Pentadbir',
        text: 'Menjana Borang Pengesahan A4 dan Sijil Rasmi PNG serta-merta, di samping Panel Admin dengan penyegerakan awan, Kertas Kerja & Analisis Soal Selidik.'
      }
    ]
  },
  {
    num: '04',
    tag: 'SLAID 04 / METODOLOGI PEMBANGUNAN',
    type: 'timeline',
    title: 'Metodologi Pembangunan Berasaskan Model ADDIE',
    lead: 'Pembangunan platform ini mengikuti lima fasa sistematik Model Reka Bentuk Pengajaran ADDIE:',
    items: [
      {
        step: 'A',
        title: 'Analysis (Analisis Keperluan)',
        text: 'Mengenal pasti jurang latihan pertolongan cemas, keperluan pendaftaran MyKad (12 digit), 5 subtopik teras, serta ambang kelulusan 80%.'
      },
      {
        step: 'D',
        title: 'Design (Reka Bentuk Sistem & Antaramuka)',
        text: 'Merangka aliran Sequential Gating, struktur data Firebase RTDB, templat sijil digital automatik, dan identiti visual Crimson Ink-Splash yang responsif.'
      },
      {
        step: 'D',
        title: 'Development (Pembangunan Teknikal)',
        text: 'Membina aplikasi web menggunakan HTML5, CSS3, JavaScript ES6+, HTML5 Canvas API, pemain video MP4 H.264, dan Firebase Realtime Database.'
      },
      {
        step: 'I',
        title: 'Implementation (Pelaksanaan & Pelancaran)',
        text: 'Dihoskan di GitHub Pages (HTTPS) untuk akses 24/7 merentas PC dan telefon pintar tanpa pemasangan aplikasi, lengkap dengan Manual Pengguna bercetak.'
      },
      {
        step: 'E',
        title: 'Evaluation (Pengujian & Analisis Soal Selidik)',
        text: 'Pengujian fungsian penuh serta penilaian kepuasan pengguna melalui Borang Soal Selidik Skala Likert 1–5 (9 item + S10 pandangan terbuka).'
      }
    ]
  },
  {
    num: '05',
    tag: 'SLAID 05 / SENI BINA & TEKNOLOGI SISTEM',
    type: 'cards-3',
    title: 'Seni Bina Teknikal & Stack Teknologi',
    lead: 'Platform direka dengan seni bina kos sifar (RM 0.00/tahun) yang pantas, selamat, dan mudah diselenggara:',
    items: [
      {
        badge: 'LAPISAN ANTARAMUKA',
        title: 'HTML5, CSS3 & JavaScript ES6+',
        text: 'Antaramuka responsif (Desktop & Telefon), cetakan PDF A4 (@media print), eksport Word (.doc), serta HTML5 Canvas API untuk penjanaan Sijil Rasmi PNG.'
      },
      {
        badge: 'LAPISAN MEDIA & KANDUNGAN',
        title: 'Pemain Video MP4 & Penjejak Aktif',
        text: 'Penstriman video tutorial CPR dan AED berformat MP4 H.264 faststart terus di dalam platform berserta pemasa tontonan aktif (>=30 saat).'
      },
      {
        badge: 'LAPISAN AWAN & HOS',
        title: 'GitHub Pages + Firebase RTDB',
        text: 'Dihoskan secara statik di GitHub Pages (HTTPS) dengan penyegerakan data peserta & soal selidik masa nyata ke Firebase Realtime Database (Asia-Southeast1).'
      }
    ]
  },
  {
    num: '06',
    tag: 'SLAID 06 / ALIRAN PROSES PENGGUNA',
    type: 'flow',
    title: 'Aliran Pembelajaran & Kawalan Kompetensi (Sequential Gating)',
    lead: 'Setiap peserta wajib melalui 6 peringkat berstruktur sebelum layak menerima pengesahan sijil:',
    steps: [
      { num: '01', title: 'Daftar Peserta', desc: 'Nama Penuh & No. Kad Pengenalan (12 digit)' },
      { num: '02', title: 'Baca Nota Lengkap', desc: '16 slaid infografik terperinci bagi 5 modul' },
      { num: '03', title: 'Tonton Video MP4', desc: 'Video tutorial wajib Modul 4 (CPR) & 5 (AED)' },
      { num: '04', title: 'Kuiz Modul', desc: '20 soalan formatif; lulus >= 75% untuk lanjut' },
      { num: '05', title: 'Ujian Akhir', desc: '15 soalan komprehensif; syarat lulus >= 80%' },
      { num: '06', title: 'Sijil & Pengesahan', desc: 'Borang A4 (PDF) & Sijil Rasmi PNG automatik' }
    ]
  },
  {
    num: '07',
    tag: 'SLAID 07 / KANDUNGAN KURIKULUM',
    type: 'timeline',
    title: 'Struktur 5 Modul Pembelajaran Asas Pertolongan Cemas',
    lead: 'Kandungan disusun secara progresif daripada prinsip asas hingga kemahiran menyelamat nyawa kritikal:',
    items: [
      {
        step: '01',
        title: 'Prinsip Pertolongan Cemas',
        text: 'Definisi, Matlamat 3M, keselamatan diri & PPE, penilaian primer DRABC serta skala kesedaran AVPU.'
      },
      {
        step: '02',
        title: 'Tanggungjawab Ahli Pertolongan Cemas',
        text: 'Prinsip Triage asas, batasan tugas (Scope of Practice), etika privasi mangsa & serahan medikal AMPLE.'
      },
      {
        step: '03',
        title: 'Tugas Ahli Pertolongan Cemas',
        text: 'Kawalan lokasi, panggilan 999 berkesan, pemeriksaan Head-to-Toe, rawatan pendarahan, melecur, patah & renjatan.'
      },
      {
        step: '04',
        title: 'Pelaksanaan CPR (Nota Lengkap + Video MP4)',
        text: 'Chain of Survival, parameter teknikal (100–120/min, 5–6 cm, nisbah 30:2), prosedur dewasa/kanak-kanak & video demonstrasi.'
      },
      {
        step: '05',
        title: 'Penggunaan AED (Nota Lengkap + Video MP4)',
        text: 'Prinsip defibrilasi, 5 pemeriksaan keselamatan khas dada, penempatan pad elektrod tepat & video demonstrasi.'
      }
    ]
  },
  {
    num: '08',
    tag: 'SLAID 08 / INOVASI & PANEL PENTADBIR',
    type: 'cards-3',
    title: 'Ciri Inovasi Utama & Analitik Admin',
    lead: 'Keunggulan sistem yang menyokong pengurusan akademik, dokumentasi inovasi, dan penilaian impak:',
    items: [
      {
        badge: 'INOVASI 01',
        title: 'Penjanaan Sijil Digital Automatik',
        text: 'HTML5 Canvas menulis Nama Penuh (auto-fit lebar), No. Kad Pengenalan, dan Tarikh Tamat tepat di ruang khas templat sijil rasmi bertandatangan Pengarah.'
      },
      {
        badge: 'INOVASI 02',
        title: 'Kertas Kerja Dwibahasa & Eksport Word',
        text: 'Panel Admin dilengkapi Kertas Kerja Inovasi lengkap (Bahasa Melayu & English) bersama data peserta langsung, cetakan PDF A4, dan muat turun Word (.doc).'
      },
      {
        badge: 'INOVASI 03',
        title: 'Analisis Soal Selidik Masa Nyata',
        text: 'Mengira Min, Sisihan Piawai (SD), 4 graf visual interaktif (Graf 1–4), huraian analisis automatik, serta eksport CSV/Word/PDF.'
      }
    ]
  },
  {
    num: '09',
    tag: 'SLAID 09 / IMPAK & POTENSI PENGKOMERSIALAN',
    type: 'cards-2',
    title: 'Impak Pelaksanaan & Potensi Perluasan',
    lead: 'Platform ini telah diuji secara langsung di persekitaran produksi (GitHub Pages + Firebase) dengan impak yang signifikan:',
    items: [
      {
        badge: 'KEBERKESANAN KOS (RM 0.00)',
        title: 'Penjimatan Kos Percetakan & Operasi',
        text: 'Menggunakan infrastruktur awan percuma (GitHub Pages & Firebase Spark) dan menjimatkan sehingga RM 5,000/tahun bagi simulasi 500 peserta.'
      },
      {
        badge: 'PENJIMATAN MASA > 90%',
        title: 'Automasi Penilaian & Pengeluaran Sijil',
        text: 'Semakan jawapan kuiz, ujian akhir, rekod kelayakan, dan pengeluaran sijil berlaku dalam < 5 saat berbanding 3–14 hari secara manual.'
      },
      {
        badge: 'KELESTARIAN HIJAU',
        title: 'Green Campus & Akses 24/7',
        text: 'Pendigitalan 100% nota, manual, ujian, borang pengesahan & sijil menyokong kampus hijau dengan akses dari mana-mana peranti.'
      },
      {
        badge: 'POTENSI REPLIKASI',
        title: 'Mudah Diadaptasi Untuk Pelbagai Kursus',
        text: 'Struktur modular dalam data.js membolehkan platform ini diadaptasi untuk kursus OSH, keselamatan makmal, kursus induksi staf, dan institusi TVET lain.'
      }
    ]
  },
  {
    num: '10',
    tag: 'SLAID 10 / KESIMPULAN & PENGHARGAAN',
    type: 'closing',
    title: 'TERIMA KASIH',
    subtitle: 'Platform Pembelajaran Asas Pertolongan Cemas Bermodul membuktikan bagaimana teknologi web moden mampu meningkatkan kecekapan latihan menyelamat nyawa secara sistematik, telus, dan mesra pengguna.',
    url: 'https://niagixecommerce-dotcom.github.io/portal-pertolongan-cemas/index.html',
    credits: [
      'Pn. Sarah Binti Mahamud',
      'En. Mohd. Faiross Bin Ibrahim',
      'En. Afiq Fahim Bin Md Yusof'
    ]
  }
];

window.renderCompetitionSlideHtml = function renderCompetitionSlideHtml(slide, totalSlides) {
  let bodyHtml = '';

  if (slide.type === 'cover') {
    bodyHtml = `
      <div class="pslide-cover">
        <img src="logo-pmtg.png" alt="Logo PMTG" class="pslide-cover-logo" />
        <span class="pslide-ribbon">${slide.tag}</span>
        <h2 class="pslide-cover-title">${slide.title}</h2>
        <p class="pslide-cover-sub">${slide.subtitle}</p>
        <div class="pslide-cover-meta">
          ${slide.meta.map((m) => `<div>${m}</div>`).join('')}
        </div>
      </div>
    `;
  } else if (slide.type === 'cards-3' || slide.type === 'cards-2') {
    const gridClass = slide.type === 'cards-3' ? 'pslide-grid-3' : 'pslide-grid-2';
    bodyHtml = `
      <div class="pslide-inner">
        <div class="pslide-header">
          <span class="pslide-ribbon">${slide.tag}</span>
          <img src="logo-pmtg.png" alt="Logo PMTG" class="pslide-mini-logo" />
        </div>
        <h2 class="pslide-title">${slide.title}</h2>
        <p class="pslide-lead">${slide.lead}</p>
        <div class="${gridClass}">
          ${slide.items
            .map(
              (item) => `
              <div class="pslide-card">
                <span class="pslide-card-badge">${item.badge}</span>
                <h3>${item.title}</h3>
                <p>${item.text}</p>
              </div>`
            )
            .join('')}
        </div>
      </div>
    `;
  } else if (slide.type === 'timeline') {
    bodyHtml = `
      <div class="pslide-inner">
        <div class="pslide-header">
          <span class="pslide-ribbon">${slide.tag}</span>
          <img src="logo-pmtg.png" alt="Logo PMTG" class="pslide-mini-logo" />
        </div>
        <h2 class="pslide-title">${slide.title}</h2>
        <p class="pslide-lead">${slide.lead}</p>
        <div class="pslide-timeline">
          ${slide.items
            .map(
              (item) => `
              <div class="pslide-tl-row">
                <div class="pslide-tl-badge">${item.step}</div>
                <div class="pslide-tl-content">
                  <strong>${item.title}</strong>
                  <span>${item.text}</span>
                </div>
              </div>`
            )
            .join('')}
        </div>
      </div>
    `;
  } else if (slide.type === 'flow') {
    bodyHtml = `
      <div class="pslide-inner">
        <div class="pslide-header">
          <span class="pslide-ribbon">${slide.tag}</span>
          <img src="logo-pmtg.png" alt="Logo PMTG" class="pslide-mini-logo" />
        </div>
        <h2 class="pslide-title">${slide.title}</h2>
        <p class="pslide-lead">${slide.lead}</p>
        <div class="pslide-flow-grid">
          ${slide.steps
            .map(
              (s) => `
              <div class="pslide-flow-step">
                <div class="pslide-flow-num">${s.num}</div>
                <h4>${s.title}</h4>
                <p>${s.desc}</p>
              </div>`
            )
            .join('')}
        </div>
      </div>
    `;
  } else if (slide.type === 'closing') {
    bodyHtml = `
      <div class="pslide-cover">
        <img src="logo-pmtg.png" alt="Logo PMTG" class="pslide-cover-logo" />
        <span class="pslide-ribbon">${slide.tag}</span>
        <h2 class="pslide-cover-title" style="font-size:3rem;">${slide.title}</h2>
        <p class="pslide-cover-sub">${slide.subtitle}</p>
        <div class="pslide-url-box">${slide.url}</div>
        <div class="pslide-cover-meta">
          <div><strong>Pasukan Inovasi:</strong> ${slide.credits.join(' &bull; ')}</div>
        </div>
      </div>
    `;
  }

  return `
    <div class="pslide-frame">
      <div class="pslide-ink-accent" aria-hidden="true"></div>
      ${bodyHtml}
      <div class="pslide-footer">
        <span>Politeknik Malaysia METrO Tasek Gelugor &bull; Platform Asas Pertolongan Cemas</span>
        <span>Slaid ${slide.num} / ${String(totalSlides).padStart(2, '0')}</span>
      </div>
    </div>
  `;
};
