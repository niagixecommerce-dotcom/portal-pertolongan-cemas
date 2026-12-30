// Kandungan Slaid Pembentangan Pertandingan (Berpandukan Kertas Kerja Pembangunan Sistem)
window.COMPETITION_SLIDES = [
  {
    num: '01',
    tag: 'SLAID 01 / PENGENALAN PROJEK',
    type: 'cover',
    title: 'PLATFORM PEMBELAJARAN INTERAKTIF ASAS PERTOLONGAN CEMAS BERMODUL',
    subtitle: 'Inovasi Pembelajaran Digital Kendiri Dengan Kawalan Kompetensi Berurutan, Penyegerakan Awan & Penjanaan Sijil Automatik',
    meta: [
      'Institusi: Politeknik METrO Tasek Gelugor (PMTG)',
      'Pembangun: Pn. Sarah Binti Mahamud | En. Mohd. Faiross Bin Ibrahim | En. Afiq Fahim Bin Md Yusof'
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
        title: 'Kekangan Masa & Akses Fleksibel',
        text: 'Jadual kuliah dan tugasan kerja yang padat menyukarkan penyertaan serentak semua pelajar dan staf dalam sesi teori bersemuka.'
      },
      {
        badge: 'MASALAH 02',
        title: 'Tiada Pengesahan Kefahaman Berperingkat',
        text: 'Bahan nota atau video yang dikongsi secara konvensional tidak dapat memastikan peserta membaca nota dan menonton video tutorial hingga tamat sebelum menduduki ujian.'
      },
      {
        badge: 'MASALAH 03',
        title: 'Pengurusan Rekod & Sijil Manual',
        text: 'Penyemakan markah ujian, pengesahan kelayakan (>=80%), serta penulisan nama pada sijil secara manual memakan masa dan terdedah kepada ralat.'
      }
    ]
  },
  {
    num: '03',
    tag: 'SLAID 03 / OBJEKTIF & SKOP PEMBANGUNAN',
    type: 'cards-2',
    title: 'Objektif Projek Pembangunan Sistem',
    lead: 'Sistem ini dibangunkan berpandukan empat objektif teras yang selaras dengan keperluan kertas kerja:',
    items: [
      {
        badge: 'OBJEKTIF 01',
        title: 'Pendigitalan Kurikulum Bermodul',
        text: 'Menyediakan 5 modul pembelajaran lengkap (Prinsip, Tanggungjawab, Tugas, CPR & AED) dalam format infografik interaktif yang mudah difahami.'
      },
      {
        badge: 'OBJEKTIF 02',
        title: 'Kawalan Pembelajaran Berurutan (Sequential Gating)',
        text: 'Mewajibkan peserta melengkapkan nota, menonton video tutorial CPR & AED, dan lulus kuiz setiap modul sebelum membuka modul seterusnya.'
      },
      {
        badge: 'OBJEKTIF 03',
        title: 'Penilaian Kompetensi & Syarat Sijil (>=80%)',
        text: 'Melaksanakan Ujian Akhir berkomputer (15 soalan) dengan penetapan syarat kelayakan minimum 80% betul bagi menjamin tahap penguasaan peserta.'
      },
      {
        badge: 'OBJEKTIF 04',
        title: 'Penjanaan Sijil Automatik & Pemantauan Admin',
        text: 'Menjana Borang Pengesahan dan Sijil Penyertaan rasmi secara automatik serta membolehkan Admin memantau markah dari mana-mana peranti.'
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
        text: 'Mengenal pasti jurang latihan pertolongan cemas, keperluan pendaftaran No. Kad Pengenalan, serta penetapan 5 subtopik teras & syarat lulus 80%.'
      },
      {
        step: 'D',
        title: 'Design (Reka Bentuk Sistem & Antaramuka)',
        text: 'Merangka aliran Sequential Gating, struktur pangkalan data peserta, templat sijil automatik, dan identiti visual Crimson Ink-Splash yang responsif.'
      },
      {
        step: 'D',
        title: 'Development (Pembangunan Teknikal)',
        text: 'Membina aplikasi web menggunakan HTML5, CSS3, JavaScript ES6+, HTML5 Canvas API, integrasi video Google Drive, dan Firebase Realtime Database.'
      },
      {
        step: 'I',
        title: 'Implementation (Pelaksanaan & Pelancaran)',
        text: 'Dihoskan melalui GitHub Pages (HTTPS) supaya boleh diakses 24/7 melalui komputer riba, tablet, dan telefon pintar tanpa pemasangan aplikasi.'
      },
      {
        step: 'E',
        title: 'Evaluation (Pengujian & Penilaian)',
        text: 'Pengujian fungsian penuh merangkumi validasi IC, penjejakan video, pemarkahan automatik, cetakan A4 1-muka, dan penyegerakan data awan.'
      }
    ]
  },
  {
    num: '05',
    tag: 'SLAID 05 / SENI BINA & TEKNOLOGI SISTEM',
    type: 'cards-3',
    title: 'Seni Bina Teknikal & Stack Teknologi',
    lead: 'Platform direka dengan seni bina ringan (zero-server cost) yang pantas, selamat, dan mudah diselenggara:',
    items: [
      {
        badge: 'LAPISAN ANTARAMUKA',
        title: 'HTML5, CSS3 & JavaScript ES6+',
        text: 'Antaramuka responsif (Desktop & Telefon), penggayaan cetakan PDF A4 (@media print), serta HTML5 Canvas API untuk melukis Nama, No. IC & Tarikh ke atas templat sijil.'
      },
      {
        badge: 'LAPISAN MEDIA & KANDUNGAN',
        title: 'Video Google Drive & Penjejak Aktif',
        text: 'Integrasi video tutorial CPR dan AED melalui iframe Google Drive berserta pemasa tontonan aktif sebelum butang pengesahan dan kuiz modul dibuka.'
      },
      {
        badge: 'LAPISAN AWAN & HOS',
        title: 'GitHub Pages + Firebase RTDB',
        text: 'Dihoskan secara statik di GitHub Pages (HTTPS) dengan penyegerakan data masa nyata ke Firebase Realtime Database (Asia-Southeast1) merentas semua peranti.'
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
      { num: '02', title: 'Baca Nota Lengkap', desc: 'Slaid infografik terperinci setiap modul' },
      { num: '03', title: 'Tonton Video', desc: 'Video tutorial wajib bagi Modul 4 (CPR) & 5 (AED)' },
      { num: '04', title: 'Kuiz Modul', desc: 'Lulus >= 75% untuk buka modul seterusnya' },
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
        title: 'Pelaksanaan CPR (Nota Lengkap + Video Tutorial)',
        text: 'Chain of Survival, parameter teknikal (100–120/min, 5–6 cm, nisbah 30:2), prosedur dewasa/kanak-kanak & video demonstrasi.'
      },
      {
        step: '05',
        title: 'Penggunaan AED (Nota Lengkap + Video Tutorial)',
        text: 'Prinsip defibrilasi, 5 pemeriksaan keselamatan khas dada, penempatan pad elektrod tepat & video demonstrasi.'
      }
    ]
  },
  {
    num: '08',
    tag: 'SLAID 08 / INOVASI & KEUNIKAN SISTEM',
    type: 'cards-3',
    title: 'Ciri Inovasi Utama Platform',
    lead: 'Tiga ciri nilai tambah yang membezakan platform ini daripada sistem e-pembelajaran biasa:',
    items: [
      {
        badge: 'INOVASI 01',
        title: 'Penjanaan Sijil Digital Automatik',
        text: 'HTML5 Canvas menulis Nama Penuh (auto-fit lebar), No. Kad Pengenalan, dan Tarikh Tamat tepat di ruang khas templat sijil rasmi bertandatangan Pengarah.'
      },
      {
        badge: 'INOVASI 02',
        title: 'Borang Pengesahan Cetakan 1-Muka A4',
        text: 'Menjana borang pengesahan rasmi lengkap dengan rekod setiap modul, markah ujian, ID pengesahan unik, dan susun atur cetakan PDF tepat 1 muka surat.'
      },
      {
        badge: 'INOVASI 03',
        title: 'Panel Admin & Penyegerakan Awan',
        text: 'Pentadbir boleh memantau statistik peserta, mencari rekod, mengeksport data ke CSV, mengemaskini maklumat platform, dan menukar templat sijil secara terus.'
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
        badge: 'KEBERKESANAN KOS',
        title: 'Kos Pembangunan & Operasi Sifar (RM 0)',
        text: 'Menggunakan infrastruktur awan percuma (GitHub Pages & Firebase Spark) tanpa memerlukan sewaan pelayan atau lesen perisian berbayar.'
      },
      {
        badge: 'PENJIMATAN MASA > 90%',
        title: 'Automasi Penilaian & Pengeluaran Sijil',
        text: 'Semakan jawapan kuiz, ujian akhir, rekod kelayakan, dan pengeluaran sijil berlaku serta-merta tanpa campur tangan manual pentadbir.'
      },
      {
        badge: 'KEBOLEHCAPAIAN 24/7',
        title: 'Akses Merentas Peranti + Manual Bercetak',
        text: 'Menyokong akses daripada telefon pintar dan PC, lengkap dengan Manual Pengguna bergambar sebenar yang boleh dicetak sebagai rujukan.'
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
          <div><strong>Pasukan Pembangun:</strong> ${slide.credits.join(' &bull; ')}</div>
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
