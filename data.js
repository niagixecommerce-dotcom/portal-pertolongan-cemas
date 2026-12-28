// Data Kurikulum Lengkap: Platform Pembelajaran Asas Pertolongan Cemas
// Mengandungi 5 Modul Lengkap (Nota Terperinci), 2 Video Tutorial Google Drive, Kuiz Modul, & Ujian Akhir (15 Soalan)

window.COURSE_DATA = {
  // Tampal URL Firebase Realtime Database di sini untuk menyegerakkan data peserta merentas semua peranti (PC & Telefon)
  // Contoh: 'https://nama-projek-default-rtdb.asia-southeast1.firebasedatabase.app'
  firebaseDbUrl: 'https://modul-pertolongan-cemas-default-rtdb.asia-southeast1.firebasedatabase.app',
  passingScorePercent: 80,
  videoMinWatchSeconds: 30, // Tempoh minimum aktif tontonan sebelum pengesahan dibuka

  surveyConfig: {
    title: 'Soal Selidik Kepuasan Penggunaan Platform Pembelajaran Asas Pertolongan Cemas',
    likertScale: [
      { value: 1, short: 'STS', label: 'Sangat Tidak Setuju' },
      { value: 2, short: 'TS', label: 'Tidak Setuju' },
      { value: 3, short: 'KS', label: 'Kurang Setuju' },
      { value: 4, short: 'S', label: 'Setuju' },
      { value: 5, short: 'SS', label: 'Sangat Setuju' }
    ],
    dimensions: [
      { id: 'A', name: 'Kemudahan Penggunaan & Antaramuka' },
      { id: 'B', name: 'Kualiti Kandungan & Pembelajaran' },
      { id: 'C', name: 'Keberkesanan, Pensijilan & Kepuasan' }
    ],
    likertQuestions: [
      {
        code: 'S1',
        dimension: 'A',
        shortLabel: 'Akses & Navigasi',
        text: 'Platform ini mudah diakses dan dinavigasi melalui komputer atau telefon pintar.'
      },
      {
        code: 'S2',
        dimension: 'A',
        shortLabel: 'Paparan & Antaramuka',
        text: 'Susun atur paparan, warna, dan tipografi portal adalah jelas, kemas, serta mesra pengguna.'
      },
      {
        code: 'S3',
        dimension: 'A',
        shortLabel: 'Pendaftaran & Aliran Modul',
        text: 'Proses pendaftaran peserta dan aliran pembelajaran bermodul (Modul 01–05) mudah difahami.'
      },
      {
        code: 'S4',
        dimension: 'B',
        shortLabel: 'Kualiti Nota & Slaid',
        text: 'Nota bergambar, slaid ringkas, dan panduan langkah demi langkah mudah difahami serta relevan.'
      },
      {
        code: 'S5',
        dimension: 'B',
        shortLabel: 'Video Tutorial CPR & AED',
        text: 'Video tutorial CPR dan AED membantu meningkatkan kefahaman praktikal pertolongan cemas.'
      },
      {
        code: 'S6',
        dimension: 'B',
        shortLabel: 'Keberkesanan Kuiz & Ujian',
        text: 'Kuiz setiap modul dan Ujian Akhir (syarat lulus 80%) berkesan untuk menguji tahap penguasaan saya.'
      },
      {
        code: 'S7',
        dimension: 'C',
        shortLabel: 'Penjanaan Sijil Automatik',
        text: 'Penjanaan Borang Pengesahan dan Sijil Digital secara automatik sangat membantu dan menjimatkan masa.'
      },
      {
        code: 'S8',
        dimension: 'C',
        shortLabel: 'Keyakinan Bertindak Cemas',
        text: 'Platform ini meningkatkan keyakinan dan kesediaan saya untuk bertindak semasa situasi kecemasan.'
      },
      {
        code: 'S9',
        dimension: 'C',
        shortLabel: 'Kepuasan & Syor Keseluruhan',
        text: 'Secara keseluruhannya, saya berpuas hati dengan penggunaan platform ini dan akan mengesyorkannya kepada orang lain.'
      }
    ],
    openQuestion: {
      code: 'S10',
      text: 'Nyatakan pandangan, ulasan, atau cadangan penambahbaikan anda terhadap Platform Pembelajaran Asas Pertolongan Cemas ini.'
    }
  },

  modules: [
    {
      id: 1,
      code: '01',
      title: 'Prinsip Pertolongan Cemas',
      shortTitle: 'PRINSIP PERTOLONGAN CEMAS',
      summary: 'Memahami definisi, matlamat 3M, keselamatan diri & PPE, penilaian primer DRABC serta skala kesedaran AVPU.',
      hasVideo: false,
      notes: [
        {
          badge: 'SLIDE 01 / DEFINISI & MATLAMAT',
          title: 'Definisi & Matlamat Utama (3M) Pertolongan Cemas',
          lead: 'Pertolongan cemas ialah bantuan awal atau rawatan kecemasan serta-merta yang diberikan kepada seseorang yang mengalami kecederaan fizikal atau serangan penyakit secara tiba-tiba menggunakan kemudahan yang ada, sebelum ketibaan ambulans atau pasukan perubatan bertauliah.',
          layout: 'grid-3',
          items: [
            {
              title: '1. Menyelamatkan Nyawa (Preserve Life)',
              text: 'Keutamaan tertinggi dalam setiap situasi kecemasan adalah mengekalkan fungsi asas hidup mangsa.',
              bullets: [
                'Memastikan saluran pernafasan mangsa sentiasa terbuka dan bebas halangan.',
                'Memulakan CPR serta-merta jika jantung dan pernafasan terhenti.',
                'Mengawal pendarahan luaran yang teruk bagi mengelakkan kehilangan darah kritikal.'
              ]
            },
            {
              title: '2. Mengelak Keadaan Bertambah Teruk (Prevent Worsening)',
              text: 'Tindakan awal bertujuan menstabilkan mangsa dan mencegah komplikasi susulan sementara menunggu rawatan hospital.',
              bullets: [
                'Menjauhkan mangsa daripada punca bahaya berterusan (api, elektrik, trafik).',
                'Menyokong atau menuap anggota yang disyaki patah supaya tidak mencederakan tisu atau saraf berhampiran.',
                'Mengelakkan pergerakan tidak perlu sekiranya disyaki berlaku kecederaan tulang belakang.'
              ]
            },
            {
              title: '3. Membantu Pemulihan (Promote Recovery)',
              text: 'Memberi sokongan fizikal dan emosi agar proses penyembuhan mangsa bermula dengan baik.',
              bullets: [
                'Menenangkan mangsa yang cemas untuk mengurangkan beban jantung dan risiko renjatan.',
                'Memberi keselesaan seperti melonggarkan pakaian ketat dan melindungi daripada cuaca sejuk atau panas.',
                'Memastikan mangsa dirujuk atau dipindahkan ke fasiliti perubatan dengan selamat.'
              ]
            }
          ]
        },
        {
          badge: 'SLIDE 02 / KESELAMATAN PENYELAMAT',
          title: 'Prinsip Keselamatan Diri & Kawalan Jangkitan',
          lead: 'Seorang ahli pertolongan cemas tidak boleh membantu mangsa jika dirinya sendiri tercedera. Keselamatan penyelamat sentiasa menjadi prinsip nombor satu.',
          layout: 'grid-2',
          items: [
            {
              title: 'Penilaian Bahaya Persekitaran (Scene Safety)',
              text: 'Sebelum melangkah ke arah mangsa, imbas kawasan sekitar selama beberapa saat untuk mengenal pasti ancaman tersembunyi.',
              bullets: [
                '<strong>Bahaya Elektrik:</strong> Jangan sentuh mangsa renjatan elektrik selagi punca kuasa belum dimatikan.',
                '<strong>Bahaya Trafik & Struktur:</strong> Pakai vest pantulan cahaya jika di jalan raya; elakkan memasuki bangunan hampir runtuh atau ruang terkurung bergas toksik.',
                '<strong>Bahaya Kebakaran / Bahan Kimia:</strong> Serahkan operasi menyelamat di zon berbahaya kepada pihak Bomba & Penyelamat.'
              ]
            },
            {
              title: 'Alat Perlindungan Diri (PPE) & Jangkitan Silang',
              text: 'Darah dan cecair badan mangsa berpotensi membawa patogen seperti Hepatitis B, Hepatitis C, dan HIV.',
              bullets: [
                'Sentiasa pakai sarung tangan pakai buang (nitril atau lateks) sebelum menyentuh luka atau darah.',
                'Gunakan pelindung muka (<em>pocket mask</em> atau <em>face shield</em>) apabila memberi bantuan pernafasan mulut-ke-mulut.',
                'Cuci tangan dengan sabun dan air bersih atau pensanitasi tangan sejurus selepas menanggalkan sarung tangan.'
              ]
            }
          ]
        },
        {
          badge: 'SLIDE 03 / PENILAIAN PRIMER DRABC',
          title: 'Urutan Sistematik Penilaian Primer (DRABC)',
          lead: 'Setiap kes kecemasan wajib dinilai mengikut urutan DRABC bagi mengesan ancaman nyawa paling kritikal dalam masa kurang daripada 30 saat:',
          layout: 'timeline',
          items: [
            {
              title: 'D — Danger (Bahaya)',
              text: 'Pastikan kawasan selamat untuk diri anda, orang awam, dan mangsa.',
              bullets: [
                'Jika kawasan tidak selamat dan nyawa mangsa terancam serta-merta (contoh: kebakaran), alihkan mangsa ke tempat selamat dengan berhati-hati.',
                'Jika kawasan selamat, jangan alihkan mangsa tanpa keperluan mendesak.'
              ]
            },
            {
              title: 'R — Response (Tindak Balas & Skala AVPU)',
              text: 'Periksa tahap kesedaran mangsa dengan menepuk kedua-dua bahu secara lembut tetapi tegas sambil bertanya dengan suara lantang: "Awak okay?"',
              bullets: [
                '<strong>A (Alert):</strong> Mangsa sedar sepenuhnya, mata terbuka dan boleh menjawab soalan.',
                '<strong>V (Voice):</strong> Mangsa hanya bertindak balas apabila dipanggil atau diberi arahan suara.',
                '<strong>P (Pain):</strong> Mangsa hanya bertindak balas terhadap rangsangan sakit ringan (contoh: cubitan ringan di bahu).',
                '<strong>U (Unresponsive):</strong> Mangsa tidak sedarkan diri langsung. Segera jerit minta bantuan dan hubungi 999.'
              ]
            },
            {
              title: 'A — Airway (Saluran Pernafasan)',
              text: 'Pada mangsa yang tidak sedarkan diri, otot lidah akan mengendur dan boleh menyumbat saluran udara di bahagian belakang tekak.',
              bullets: [
                'Buka saluran pernafasan menggunakan teknik <strong>Dongakkan Kepala & Angkat Dagu (Head-Tilt Chin-Lift)</strong>.',
                'Jika mangsa disyaki mengalami kecederaan leher atau tulang belakang (contoh: kemalangan jalan raya, jatuh dari tempat tinggi), gunakan teknik <strong>Jaw Thrust</strong> tanpa mendongakkan kepala.',
                'Periksa mulut secara visual; keluarkan bendasing yang jelas kelihatan dan mudah dicapai sahaja.'
              ]
            },
            {
              title: 'B — Breathing (Pernafasan)',
              text: 'Periksa sama ada mangsa bernafas secara normal selama <strong>tidak melebihi 10 saat</strong> menggunakan teknik Lihat, Dengar, dan Rasa.',
              bullets: [
                '<strong>Lihat:</strong> Perhatikan pergerakan naik turun dada mangsa.',
                '<strong>Dengar:</strong> Dekatkan telinga ke mulut/hidung mangsa untuk mendengar bunyi aliran udara.',
                '<strong>Rasa:</strong> Rasakan hembusan nafas hangat pada pipi anda.',
                '<em>Awas Agonal Gasping:</em> Nafas tercungap-cungap sekali-sekala BUKAN pernafasan normal dan menandakan henti jantung.'
              ]
            },
            {
              title: 'C — Circulation (Peredaran Darah)',
              text: 'Jika mangsa tidak bernafas secara normal, anggap jantung telah berhenti dan mulakan tekanan dada (CPR) serta-merta.',
              bullets: [
                'Jika mangsa bernafas normal, periksa keseluruhan badan bagi mengesan pendarahan luaran yang serius.',
                'Hentikan pendarahan aktif dengan tekanan langsung menggunakan kain bersih.'
              ]
            }
          ],
          callout: 'Prinsip Emas Pengendalian: Jangan sekali-kali memberi makanan atau minuman kepada mangsa yang tidak sedarkan diri, mengantuk, atau mengalami kecederaan parah kerana ia berisiko menyebabkan mangsa tercekik.'
        }
      ],
      quiz: [
        {
          question: 'Apakah tiga matlamat utama (3M) dalam pertolongan cemas?',
          options: [
            'Menyelamatkan nyawa, mengelakkan keadaan bertambah teruk, dan membantu pemulihan',
            'Memberi ubat tahan sakit, menjalankan pembedahan kecil, dan membawa pulang mangsa',
            'Mengambil gambar kejadian, memanggil media, dan menunggu polis',
            'Menggantikan tugas doktor di hospital sepenuhnya'
          ],
          correctIndex: 0
        },
        {
          question: 'Dalam prinsip DRABC, apakah langkah PERTAMA yang mesti dilakukan sebelum menyentuh mangsa?',
          options: [
            'Terus melakukan tekanan dada (CPR)',
            'Menilai bahaya (Danger) di persekitaran tempat kejadian',
            'Memberi mangsa minum air suam',
            'Mengangkat mangsa ke tempat duduk'
          ],
          correctIndex: 1
        },
        {
          question: 'Berapa lamakah masa maksimum yang disyorkan untuk memeriksa pernafasan normal mangsa?',
          options: ['30 saat', '1 minit', 'Tidak melebihi 10 saat', '5 minit'],
          correctIndex: 2
        },
        {
          question: 'Apakah tujuan teknik Dongakkan Kepala & Angkat Dagu (Head-Tilt Chin-Lift)?',
          options: [
            'Menghentikan pendarahan hidung',
            'Membuka saluran pernafasan mangsa yang tidak sedarkan diri',
            'Mengukur suhu badan mangsa',
            'Mengurangkan bengkak di kaki'
          ],
          correctIndex: 1
        }
      ]
    },
    {
      id: 2,
      code: '02',
      title: 'Tanggungjawab Ahli Pertolongan Cemas',
      shortTitle: 'TANGGUNGJAWAB AHLI',
      summary: 'Mengenal pasti peranan teras, prinsip triage asas, batasan tugas (scope of practice), etika privasi, dan serahan medikal AMPLE.',
      hasVideo: false,
      notes: [
        {
          badge: 'SLIDE 01 / PERANAN & KEUTAMAAN',
          title: 'Tanggungjawab Teras & Penentuan Keutamaan (Triage)',
          lead: 'Ahli pertolongan cemas bertindak sebagai barisan hadapan yang mengekalkan kestabilan mangsa antara waktu kejadian sehingga bantuan profesional tiba. Apabila berhadapan lebih daripada seorang mangsa, penentuan keutamaan amat kritikal.',
          layout: 'grid-2',
          items: [
            {
              title: 'Menilai & Mengawal Emosi Diri',
              text: 'Ketenangan penyelamat memberi keyakinan kepada mangsa dan orang di sekeliling.',
              bullets: [
                'Elakkan tindakan terburu-buru yang boleh memburukkan kecederaan mangsa.',
                'Bercakap dengan nada yang tenang, jelas, dan meyakinkan walaupun mangsa dalam kesakitan.',
                'Arahkan orang ramai yang tidak membantu supaya berundur bagi memberi pengudaraan dan ruang kerja.'
              ]
            },
            {
              title: 'Mengenal Pasti Keutamaan Rawatan (Triage Asas)',
              text: 'Rawat kecederaan yang paling mengancam nyawa terlebih dahulu mengikut urutan kritikal.',
              bullets: [
                '<strong>Keutamaan 1 (Paling Kritikal):</strong> Saluran nafas tersumbat, tidak bernafas / henti jantung, pendarahan arteri yang memancut.',
                '<strong>Keutamaan 2 (Sederhana):</strong> Patah tulang besar, luka terbakar luas, tanda-tanda renjatan.',
                '<strong>Keutamaan 3 (Ringan):</strong> Luka calar kecil, terseliuh ringan (mangsa sedar dan boleh berjalan).'
              ]
            }
          ]
        },
        {
          badge: 'SLIDE 02 / BATASAN & ETIKA',
          title: 'Batasan Tugas (Scope of Practice) & Etika Profesional',
          lead: 'Walaupun niat kita mahu membantu, ahli pertolongan cemas terikat dengan had kemahiran serta tanggungjawab undang-undang dan etika kemanusiaan.',
          layout: 'grid-2',
          items: [
            {
              title: 'Perkara Yang WAJIB Dipatuhi (Had Rawatan)',
              text: 'Rawatan awal mestilah selamat, tidak invasif, dan selaras dengan latihan asas pertolongan cemas.',
              bullets: [
                'Hanya lakukan prosedur yang anda terlatih dan yakin untuk laksanakan.',
                '<strong>Dilarang memberi ubat preskripsi</strong> atau ubat milik peribadi kepada mangsa (kecuali membantu mangsa mengambil ubat kecemasan miliknya sendiri seperti inhaler asma atau EpiPen jika dibenarkan).',
                'Jangan sekali-kali mengisytiharkan kematian mangsa; hanya pegawai perubatan bertauliah berhak berbuat demikian.'
              ]
            },
            {
              title: 'Menjaga Maruah, Aurat & Kerahsiaan Mangsa',
              text: 'Setiap mangsa berhak dilayan dengan penuh hormat tanpa mengira latar belakang.',
              bullets: [
                'Lindungi bahagian tubuh mangsa daripada pandangan orang ramai yang berkerumun (gunakan kain penutup jika perlu).',
                '<strong>Larangan Keras Media Sosial:</strong> Dilarang merakam gambar atau video kecederaan mangsa dan menyebarkannya di WhatsApp, TikTok, atau media sosial lain.',
                'Rekod maklumat peribadi mangsa hanya untuk diserahkan kepada pihak ambulans, polis, atau majikan/waris yang sah.'
              ]
            }
          ]
        },
        {
          badge: 'SLIDE 03 / SERAHAN MEDIKAL AMPLE',
          title: 'Tanggungjawab Rekod & Serahan Kepada Paramedik',
          lead: 'Apabila ambulans atau pasukan perubatan tiba, ahli pertolongan cemas bertanggungjawab menyampaikan maklumat yang tepat dan ringkas menggunakan format AMPLE.',
          layout: 'timeline',
          items: [
            {
              title: 'A — Allergies (Alahan)',
              text: 'Tanya mangsa (jika sedar) atau periksa gelang/kad perubatan jika mangsa mempunyai alahan terhadap ubat-ubatan (contoh: Penisilin) atau makanan tertentu.'
            },
            {
              title: 'M — Medication (Ubat-ubatan Semasa)',
              text: 'Kenal pasti ubat yang sedang diambil oleh mangsa secara berkala (contoh: ubat cair darah, insulin, ubat darah tinggi, atau inhaler).'
            },
            {
              title: 'P — Past Medical History (Sejarah Penyakit)',
              text: 'Maklumkan jika mangsa diketahui menghidap penyakit kronik seperti sakit jantung, asma, sawan (epilepsi), atau diabetes.'
            },
            {
              title: 'L — Last Meal (Makanan/Minuman Terakhir)',
              text: 'Catat masa terakhir mangsa makan atau minum (maklumat ini penting untuk pasukan hospital sekiranya pembedahan kecemasan diperlukan).'
            },
            {
              title: 'E — Events (Kronologi Kejadian & Rawatan Diberi)',
              text: 'Terangkan punca kecederaan (contoh: jatuh dari tangga 3 meter, pengsan tiba-tiba), masa kejadian, serta semua rawatan awal yang telah diberikan (contoh: masa CPR dimulakan, bilangan kejutan AED).'
            }
          ],
          callout: 'Tanggungjawab Kesinambungan: Jangan tinggalkan mangsa bersendirian sehingga serahan rasmi kepada pasukan perubatan atau waris yang bertanggungjawab selesai dilakukan.'
        }
      ],
      quiz: [
        {
          question: 'Apakah sikap yang paling tepat bagi seorang ahli pertolongan cemas apabila tiba di lokasi kecemasan?',
          options: [
            'Panik dan segera mengalihkan mangsa tanpa memeriksa keadaan',
            'Bertenang, menilai keselamatan lokasi, dan mengenal pasti keadaan mangsa',
            'Menunggu sahaja sehingga ambulans tiba tanpa berbuat apa-apa',
            'Memberi ubat penahan sakit milik sendiri kepada mangsa'
          ],
          correctIndex: 1
        },
        {
          question: 'Mengapakah ahli pertolongan cemas dilarang menyebarkan gambar mangsa di media sosial?',
          options: [
            'Untuk menjaga maruah, privasi, dan kerahsiaan mangsa sebagai etika penyelamat',
            'Kerana kamera telefon boleh merosakkan luka',
            'Kerana ambulans tidak akan datang jika gambar diambil',
            'Untuk menjimatkan bateri telefon sahaja'
          ],
          correctIndex: 0
        },
        {
          question: 'Apakah maklumat penting yang perlu diserahkan kepada pasukan paramedik apabila mereka tiba?',
          options: [
            'Nama penuh semua saksi di tempat kejadian',
            'Punca kejadian, keadaan awal mangsa, dan rawatan pertolongan cemas yang telah diberikan',
            'Harga kos peti pertolongan cemas yang digunakan',
            'Pendapat peribadi tentang siapa yang bersalah'
          ],
          correctIndex: 1
        },
        {
          question: 'Bilakah ahli pertolongan cemas dibenarkan menggunakan ubat preskripsi doktor kepada mangsa?',
          options: [
            'Pada bila-bila masa jika mangsa meminta',
            'Tidak dibenarkan; rawatan pertolongan cemas terhad kepada bantuan awal tanpa preskripsi ubat',
            'Setiap kali mangsa pengsan',
            'Hanya jika terdapat luka kecil'
          ],
          correctIndex: 1
        }
      ]
    },
    {
      id: 3,
      code: '03',
      title: 'Tugas Ahli Pertolongan Cemas',
      shortTitle: 'TUGAS AHLI PERTOLONGAN CEMAS',
      summary: 'Urutan tugas praktikal di lapangan: kawalan lokasi, panggilan 999 berkesan, pemeriksaan head-to-toe, dan rawatan kecederaan lazim.',
      hasVideo: false,
      notes: [
        {
          badge: 'SLIDE 01 / ALIRAN TUGAS LAPANGAN',
          title: '5 Tugas Utama Semasa Mengendalikan Kecemasan',
          lead: 'Di lapangan sebenar, tugas ahli pertolongan cemas bukan sekadar merawat luka, tetapi menguruskan keseluruhan situasi kecemasan secara teratur.',
          layout: 'timeline',
          items: [
            {
              title: 'Tugas 1: Kawal Tempat Kejadian & Hentikan Punca Bahaya',
              text: 'Matikan suis mesin/elektrik jika selamat, letakkan kon keselamatan atau tanda amaran jika di jalan raya, dan minta orang ramai memberi ruang.'
            },
            {
              title: 'Tugas 2: Aktifkan Panggilan Kecemasan 999 Dengan Tepat',
              text: 'Elakkan sindrom "penonton pasif" (bystander effect). Tunjuk secara spesifik kepada seorang individu (contoh: "Awak yang berbaju biru, telefon 999 sekarang dan beritahu ada mangsa pengsan!").',
              bullets: [
                'Nyatakan lokasi tepat berserta nama jalan, tingkat bangunan, atau mercu tanda terdekat.',
                'Berikan nombor telefon anda yang boleh dihubungi semula.',
                'Nyatakan jenis kecemasan, bilangan mangsa, tahap kesedaran, dan rawatan yang sedang diberi (contoh: CPR sedang dijalankan).',
                '<strong>Jangan tutup panggilan dahulu</strong> sehingga operator 999 mengesahkan semua maklumat telah diterima.'
              ]
            },
            {
              title: 'Tugas 3: Lakukan Pemeriksaan Sekunder (Head-to-Toe)',
              text: 'Setelah penilaian primer DRABC stabil, periksa tubuh mangsa dari kepala hingga kaki untuk mengesan kecederaan yang tidak ketara.',
              bullets: [
                '<strong>Kepala & Muka:</strong> Kesan benjolan, luka kulit kepala, atau keluar darah/cecair jernih dari telinga dan hidung.',
                '<strong>Leher & Dada:</strong> Periksa kesakitan pada tulang leher, pergerakan dada simetri, dan luka tusukan.',
                '<strong>Abdomen & Pelvis:</strong> Kesan ketegangan, lebam, atau kesakitan melampau apabila ditekan lembut.',
                '<strong>Anggota Tangan & Kaki:</strong> Periksa perubahan bentuk tulang, bengkak, suhu kulit, dan keupayaan menggerakkan jari.'
              ]
            },
            {
              title: 'Tugas 4: Berikan Rawatan Awal Yang Tepat',
              text: 'Gunakan peralatan dalam peti pertolongan cemas (kain kasa steril, pembalut gulung, anduh segi tiga, plaster) mengikut jenis kecederaan mangsa.'
            },
            {
              title: 'Tugas 5: Pemantauan Berterusan Hingga Bantuan Tiba',
              text: 'Periksa semula pernafasan, nadi, warna kulit, dan tahap kesedaran mangsa setiap 3 hingga 5 minit kerana keadaan mangsa boleh merosot secara tiba-tiba.'
            }
          ]
        },
        {
          badge: 'SLIDE 02 / RAWATAN KECEDERAAN LAZIM',
          title: 'Panduan Tugas Rawatan Kecederaan Khusus',
          lead: 'Berikut ialah prosedur rawatan lapangan yang betul bagi empat kecederaan paling kerap berlaku:',
          layout: 'grid-2',
          items: [
            {
              title: '1. Mengawal Pendarahan Luaran',
              text: 'Kehilangan darah yang banyak boleh membawa kepada renjatan dan maut dalam beberapa minit.',
              bullets: [
                'Lakukan <strong>tekanan langsung (direct pressure)</strong> terus di atas luka menggunakan kain kasa steril atau kain bersih.',
                'Jika darah menembusi lapisan kain pertama, <strong>jangan cabut kain tersebut</strong>; tambah lapisan kain baharu di atasnya dan teruskan tekanan.',
                'Balut dengan kemas menggunakan pembalut gulung (pastikan hujung jari masih hangat dan tidak kebiruan).',
                'Jika terdapat objek tertusuk (contoh: kaca atau besi), jangan cabut objek tersebut; buat balutan cincin di sekeliling objek untuk menstabilkannya.'
              ]
            },
            {
              title: '2. Merawat Luka Terbakar & Melecur',
              text: 'Rawatan segera dalam 20 minit pertama mengurangkan kerosakan tisu kulit yang lebih dalam.',
              bullets: [
                'Sejukkan kawasan terbakar dengan mengalirkan <strong>air paip sejuk yang bersih selama sekurang-kurangnya 20 minit</strong>.',
                'Tanggalkan jam tangan, cincin, atau tali pinggang berhampiran kawasan terbakar sebelum bengkak berlaku.',
                'Tutup luka secara longgar dengan plastik pembungkus bersih (<em>cling film</em>) atau kain kasa tidak melekat.',
                '<strong>LARANGAN:</strong> Jangan letak ais secara terus, jangan sapu ubat gigi, mentega, kicap, atau minyak, dan jangan pecahkan gelembung air.'
              ]
            },
            {
              title: '3. Menguruskan Kepatahan & Terseliuh',
              text: 'Tujuan utama adalah mengurangkan kesakitan dan menghalang hujung tulang daripada mencederakan saluran darah atau saraf.',
              bullets: [
                'Sokong dan rehatkan anggota yang cedera pada posisi yang paling selesa bagi mangsa.',
                'Gunakan tuap (<em>splint</em>) atau anduh segi tiga untuk mengehadkan pergerakan sendi di atas dan di bawah bahagian yang patah.',
                'Jika tulang terkeluar menembusi kulit (patah terbuka), tutup dengan kain steril dan kawal pendarahan di sekelilingnya tanpa menolak tulang masuk semula.'
              ]
            },
            {
              title: '4. Menangani Renjatan (Shock) & Posisi Pemulihan',
              text: 'Renjatan berlaku apabila aliran darah beroksigen ke organ penting merosot mendadak.',
              bullets: [
                '<strong>Tanda Renjatan:</strong> Kulit pucat, sejuk dan berpeluh (clammy), nadi cepat tetapi lemah, bernafas laju, loya, dan pening.',
                'Baringkan mangsa terlentang, tinggikan kedua-dua kaki kira-kira 15–30 cm (jika tiada kecederaan kaki, pinggul, atau tulang belakang), longgarkan pakaian ketat, dan selimutkan mangsa.',
                '<strong>Posisi Pemulihan (Recovery Position):</strong> Jika mangsa tidak sedarkan diri tetapi masih bernafas normal, baringkan mangsa secara mengiring, bengkokkan lutut atas sebagai penyokong, dan dongakkan sedikit dagu ke bawah supaya lidah tidak menyekat nafas dan muntah boleh mengalir keluar.'
              ]
            }
          ]
        }
      ],
      quiz: [
        {
          question: 'Apakah nombor talian kecemasan rasmi di Malaysia yang perlu dihubungi semasa kecemasan?',
          options: ['911', '999', '1122', '888'],
          correctIndex: 1
        },
        {
          question: 'Apakah tindakan yang betul apabila merawat mangsa melecur ringan akibat air panas?',
          options: [
            'Menyapu ubat gigi atau kicap pada bahagian melecur',
            'Mengalirkan air sejuk yang bersih ke kawasan melecur selama sekurang-kurangnya 20 minit',
            'Memecahkan semua gelembung air dengan jarum',
            'Meletakkan ketulan ais secara terus ke atas kulit'
          ],
          correctIndex: 1
        },
        {
          question: 'Bilakah Posisi Pemulihan (Recovery Position) digunakan?',
          options: [
            'Apabila mangsa tidak sedarkan diri tetapi masih bernafas secara normal dan tiada syak kecederaan tulang belakang',
            'Apabila mangsa mengalami henti jantung dan tidak bernafas',
            'Apabila mangsa sedar dan hanya mengalami luka di jari',
            'Semasa melakukan tekanan dada CPR'
          ],
          correctIndex: 0
        },
        {
          question: 'Apakah langkah paling berkesan untuk menghentikan pendarahan luaran yang aktif?',
          options: [
            'Mencuci luka dengan sabun kuat tanpa menekan',
            'Melakukan tekanan langsung (direct pressure) pada luka dengan kain bersih',
            'Membiarkan darah mengalir supaya luka bersih',
            'Mengurut kawasan sekitar luka'
          ],
          correctIndex: 1
        }
      ]
    },
    {
      id: 4,
      code: '04',
      title: 'Pelaksanaan CPR (Cardiopulmonary Resuscitation)',
      shortTitle: 'PELAKSANAAN CPR',
      summary: 'Teknik menyelamatkan nyawa apabila jantung terhenti: Rantai Kelangsungan Hidup, parameter teknikal 30:2, langkah demi langkah & video tutorial.',
      hasVideo: true,
      video: {
        title: 'Video Tutorial Pelaksanaan CPR Berkualiti Tinggi',
        description: 'Tonton video demonstrasi pelaksanaan CPR ini hingga selesai sebelum menjawab kuiz modul.',
        videoUrl: 'videos/cpr.mp4',
        embedUrl: 'https://drive.google.com/file/d/1tSwFEHa7rwFeOegupjq45j12cGEr6Az6/preview',
        externalUrl: 'https://drive.google.com/file/d/1tSwFEHa7rwFeOegupjq45j12cGEr6Az6/view?usp=sharing'
      },
      notes: [
        {
          badge: 'SLIDE 01 / RANTAI KELANGSUNGAN HIDUP',
          title: 'Mengapa CPR Segera Sangat Kritikal?',
          lead: 'Apabila jantung berhenti mengepam (henti jantung mengejut), aliran darah beroksigen ke otak terhenti serta-merta. Sel otak mula mengalami kerosakan kekal dalam masa 4 hingga 6 minit, dan peluang hidup mangsa menurun sebanyak 7% hingga 10% bagi setiap minit yang berlalu tanpa CPR.',
          layout: 'grid-2',
          items: [
            {
              title: 'Fungsi Sebenar CPR',
              text: 'Tekanan dada bertindak sebagai pam jantung tiruan yang menolak darah beroksigen ke otak dan otot jantung sendiri bagi melambatkan kematian sel sehingga kejutan AED atau pasukan paramedik tiba.'
            },
            {
              title: '5 Pautan Chain of Survival',
              text: 'Kejayaan menyelamatkan mangsa bergantung kepada tindakan pantas mengikut turutan:',
              bullets: [
                '<strong>1. Pengesanan Awal & Panggilan 999:</strong> Kenal pasti henti jantung dan hubungi bantuan segera.',
                '<strong>2. CPR Awal Berkualiti Tinggi:</strong> Mulakan tekanan dada serta-merta.',
                '<strong>3. Defibrilasi Awal (AED):</strong> Gunakan AED secepat mungkin.',
                '<strong>4. Bantuan Hayat Lanjutan:</strong> Rawatan oleh pasukan paramedik di lokasi & ambulans.',
                '<strong>5. Penjagaan Pasca Henti Jantung:</strong> Rawatan rapi di hospital.'
              ]
            }
          ]
        },
        {
          badge: 'SLIDE 02 / PARAMETER TEKNIKAL CPR',
          title: 'Standard CPR Dewasa Berkualiti Tinggi',
          lead: 'CPR hanya berkesan sekiranya dilakukan mengikut parameter kedalaman, kelajuan, dan posisi yang tepat:',
          layout: 'grid-3',
          items: [
            {
              title: 'Kadar: 100 – 120 Tekanan / Minit',
              text: 'Tekan secara konsisten dan berirama (kira-kira 2 tekanan sesaat).',
              bullets: [
                'Terlalu perlahan gagal menghasilkan tekanan darah mencukupi.',
                'Terlalu laju (>120/min) menyebabkan jantung tidak sempat terisi darah.'
              ]
            },
            {
              title: 'Kedalaman: 5 cm – 6 cm',
              text: 'Tekan dada dewasa sedalam 5 hingga 6 cm (kira-kira 2 hingga 2.4 inci) pada bahagian tengah tulang dada.',
              bullets: [
                'Pastikan dada kembali mengembang sepenuhnya (<strong>Full Chest Recoil</strong>) selepas setiap tekanan.',
                'Jangan angkat tangan daripada dada, tetapi lepaskan berat badan sepenuhnya.'
              ]
            },
            {
              title: 'Nisbah: 30 Tekanan : 2 Hembusan',
              text: 'Setiap 1 kitaran terdiri daripada 30 tekanan dada diikuti 2 hembusan nafas (1 saat setiap hembusan).',
              bullets: [
                'Minimakan gangguan tekanan dada di bawah 10 saat.',
                'Jika tidak terlatih memberi hembusan atau tiada pelindung muka, lakukan <strong>Hands-Only CPR</strong> (tekanan dada tanpa henti).'
              ]
            }
          ]
        },
        {
          badge: 'SLIDE 03 / LANGKAH DEMI LANGKAH',
          title: 'Prosedur Pelaksanaan CPR Dewasa Di Lapangan',
          lead: 'Ikuti urutan 6 langkah ini dengan tertib apabila menemui mangsa yang rebah secara tiba-tiba:',
          layout: 'timeline',
          items: [
            {
              title: 'Langkah 1: Pastikan Keselamatan & Periksa Tindak Balas',
              text: 'Imbas bahaya persekitaran. Tepuk kedua-dua bahu mangsa dengan kuat dan jerit: "Awak okay?!".'
            },
            {
              title: 'Langkah 2: Minta Bantuan, Hubungi 999 & Dapatkan AED',
              text: 'Jika tiada tindak balas, tunjuk kepada seorang saksi untuk menelefon 999 dan meminta seorang lagi membawa mesin AED terdekat.'
            },
            {
              title: 'Langkah 3: Buka Saluran Nafas & Periksa Pernafasan (<= 10 Saat)',
              text: 'Dongakkan kepala dan angkat dagu. Lihat pergerakan dada selama maksimum 10 saat. Jika tiada nafas atau hanya tercungap-cungap (agonal gasping), baringkan mangsa terlentang di atas permukaan yang rata dan keras (lantai).'
            },
            {
              title: 'Langkah 4: Posisi Tangan & Postur Badan Penyelamat',
              text: 'Melutut di sisi dada mangsa. Letakkan tumit sebelah tangan di bahagian tengah tulang dada (separuh bawah sternum / antara garisan puting). Tindihkan tangan kedua di atas tangan pertama dan kunci jari-jemari anda. Luruskan kedua-dua siku dan condongkan bahu tepat 90 darjah di atas dada mangsa.'
            },
            {
              title: 'Langkah 5: Lakukan 30 Tekanan Dada Berkualiti',
              text: 'Gunakan berat bahagian atas badan anda (bukan tenaga jari/lengan semata-mata) untuk menekan ke bawah sedalam 5–6 cm sebanyak 30 kali sambil mengira dengan kuat.'
            },
            {
              title: 'Langkah 6: Beri 2 Hembusan Pernafasan & Teruskan Kitaran',
              text: 'Dongakkan kepala, picit hidung mangsa hingga tertutup, lekapkan mulut (atau pocket mask) pada mulut mangsa, dan hembus perlahan selama 1 saat sehingga dada kelihatan naik. Ulang hembusan kedua, kemudian teruskan semula tekanan dada 30:2 tanpa henti.'
            }
          ]
        },
        {
          badge: 'SLIDE 04 / VARIASI & SYARAT BERHENTI',
          title: 'Ringkasan Kanak-Kanak/Bayi & Bila Menghentikan CPR',
          lead: 'Teknik asas adalah sama tetapi disesuaikan mengikut saiz fizikal mangsa, dan CPR hanya boleh dihentikan dalam keadaan tertentu sahaja.',
          layout: 'grid-2',
          items: [
            {
              title: 'Perbezaan Mengikut Kumpulan Umur',
              text: 'Kadar tekanan kekal 100–120/minit untuk semua peringkat umur.',
              bullets: [
                '<strong>Dewasa:</strong> 2 tangan di tengah dada, kedalaman 5–6 cm.',
                '<strong>Kanak-kanak (1–8 tahun):</strong> 1 atau 2 tangan bergantung pada saiz tubuh, kedalaman kira-kira 5 cm (1/3 ketebalan dada).',
                '<strong>Bayi (< 1 tahun):</strong> Guna 2 jari (telunjuk & jari tengah) di tengah dada betul-betul di bawah garisan puting, kedalaman kira-kira 4 cm.'
              ]
            },
            {
              title: '4 Syarat Sah Menghentikan CPR',
              text: 'Jangan berhenti melakukan CPR walaupun terdengar bunyi retakan tulang rusuk kecil (nyawa lebih utama). Hentikan hanya jika:',
              bullets: [
                'Mangsa menunjukkan tanda-tanda pemulihan (bernafas normal, batuk, atau bergerak).',
                'Mesin AED tiba dan mengarahkan semua orang menjauhkan diri untuk analisis ritma.',
                'Pasukan perubatan / paramedik tiba dan mengambil alih tugas.',
                'Penyelamat terlalu keletihan fizikal atau kawasan tiba-tiba menjadi tidak selamat.'
              ]
            }
          ],
          callout: 'Petua Penting: Jika terdapat penyelamat kedua yang terlatih, tukar giliran melakukan tekanan dada setiap 2 minit (5 kitaran 30:2) dalam masa kurang 5 saat bagi mengelakkan keletihan dan mengekalkan kualiti tekanan.'
        }
      ],
      quiz: [
        {
          question: 'Apakah nisbah standard tekanan dada kepada hembusan pernafasan bagi CPR dewasa?',
          options: [
            '15 tekanan : 1 hembusan',
            '30 tekanan : 2 hembusan',
            '50 tekanan : 5 hembusan',
            '10 tekanan : 2 hembusan'
          ],
          correctIndex: 1
        },
        {
          question: 'Berapakah kedalaman tekanan dada yang disyorkan semasa melakukan CPR ke atas orang dewasa?',
          options: ['1 hingga 2 cm', '3 hingga 4 cm', '5 hingga 6 cm', '10 hingga 12 cm'],
          correctIndex: 2
        },
        {
          question: 'Berapakah kadar kelajuan tekanan dada CPR yang betul?',
          options: [
            '40 hingga 60 kali seminit',
            '60 hingga 80 kali seminit',
            '100 hingga 120 kali seminit',
            '150 hingga 180 kali seminit'
          ],
          correctIndex: 2
        },
        {
          question: 'Mengapakah kita perlu membenarkan dada mangsa mengembang semula sepenuhnya (full chest recoil) selepas setiap tekanan?',
          options: [
            'Supaya jantung dapat terisi semula dengan darah sebelum tekanan seterusnya',
            'Untuk memberi masa kepada penyelamat berehat seketika',
            'Untuk mengelakkan baju mangsa terkoyak',
            'Supaya mangsa boleh bercakap'
          ],
          correctIndex: 0
        }
      ]
    },
    {
      id: 5,
      code: '05',
      title: 'Penggunaan AED (Automated External Defibrillator)',
      shortTitle: 'PENGGUNAAN AED',
      summary: 'Fungsi defibrilasi AED, persediaan keselamatan khas dada & persekitaran, 4 langkah operasi tepat, serta video tutorial penggunaan AED.',
      hasVideo: true,
      video: {
        title: 'Video Tutorial Penggunaan AED',
        description: 'Tonton video demonstrasi penggunaan mesin AED ini hingga selesai sebelum menjawab kuiz modul.',
        videoUrl: 'videos/aed.mp4',
        embedUrl: 'https://drive.google.com/file/d/1ROX3APeDzls7Mg8kHc7TiUNGna5DawNR/preview',
        externalUrl: 'https://drive.google.com/file/d/1ROX3APeDzls7Mg8kHc7TiUNGna5DawNR/view?usp=sharing'
      },
      notes: [
        {
          badge: 'SLIDE 01 / PENGENALAN & FUNGSI AED',
          title: 'Apa Itu AED & Bagaimana Ia Menyelamatkan Nyawa?',
          lead: 'AED (Automated External Defibrillator) ialah peranti elektronik mudah alih yang direka khas untuk menganalisis ritma elektrik jantung mangsa henti jantung secara automatik dan menghantar kejutan elektrik terkawal (defibrilasi) untuk menghentikan ritma tidak teratur agar jantung dapat berdegup normal semula.',
          layout: 'grid-2',
          items: [
            {
              title: 'Selamat & Pintar Untuk Orang Awam',
              text: 'Anda tidak perlu risau tersalah memberi kejutan elektrik kepada orang yang sihat.',
              bullets: [
                'AED dilengkapi mikrofon/arahan suara (<em>voice prompt</em>) serta lampu penunjuk langkah demi langkah.',
                'Mesin hanya akan mengecas dan membenarkan kejutan jika ia mengesan ritma berbahaya seperti <strong>Ventricular Fibrillation (VF)</strong> atau <strong>Pulseless Ventricular Tachycardia (VT)</strong>.',
                'Jika ritma tidak sesuai dikejutkan, AED akan menyebut <em>"No Shock Advised"</em> dan mengarahkan CPR diteruskan.'
              ]
            },
            {
              title: 'Gabungan CPR + AED',
              text: 'AED tidak menggantikan CPR; kedua-duanya saling melengkapi.',
              bullets: [
                'Penggunaan AED dalam masa 3 hingga 5 minit pertama selepas mangsa rebah meningkatkan kadar kelangsungan hidup sehingga lebih 50–70%.',
                'CPR perlu diteruskan tanpa henti sementara seseorang mengambil, membuka, dan melekatkan pad AED.'
              ]
            }
          ]
        },
        {
          badge: 'SLIDE 02 / PERSEDIAAN KESELAMATAN KHAS',
          title: '5 Pemeriksaan Keselamatan Sebelum Melekatkan Pad AED',
          lead: 'Sebelum melekatkan pad elektrod pada dada mangsa yang terdedah, periksa dan atasi situasi khas berikut bagi mengelakkan renjatan atau kecederaan:',
          layout: 'timeline',
          items: [
            {
              title: '1. Dada Basah, Peluh Lebat atau Lopak Air',
              text: 'Air mengalirkan elektrik. Jika mangsa basah kuyup (contoh: lemas atau hujan), alihkan mangsa dari lopak air dan <strong>lap dada sehingga benar-benar kering</strong> menggunakan tuala atau kain sebelum melekatkan pad.'
            },
            {
              title: '2. Bulu Dada Yang Terlalu Lebat',
              text: 'Bulu dada yang tebal boleh menghalang pad daripada melekat rapat pada kulit. Tekan pad dengan kuat; jika mesin masih memberi amaran "Check Electrodes", cukur kawasan tersebut (menggunakan pisau cukur dalam kit AED) atau tarik pad lama dan tampal set pad ganti yang baharu.'
            },
            {
              title: '3. Tampalan Ubat (Medication Patch)',
              text: 'Jika terdapat tampalan ubat (seperti tampalan nitrogliserin untuk sakit jantung) di kawasan penempatan pad, tanggalkannya menggunakan sarung tangan dan lap bersih sisa ubat pada kulit supaya tidak berlaku percikan elektrik atau kulit terbakar.'
            },
            {
              title: '4. Peranti Implan (Pacemaker / ICD)',
              text: 'Jika kelihatan parut pembedahan atau bonjolan keras di bawah kulit dada atas (biasanya di kiri atau kanan bawah tulang selangka), elakkan meletakkan pad tepat di atasnya. Lekatkan pad sekurang-kurangnya <strong>2.5 cm (1 inci) jauh</strong> dari bonjolan tersebut.'
            },
            {
              title: '5. Barang Kemas Logam & Aliran Oksigen',
              text: 'Alihkan rantai leher logam agar tidak bersentuhan dengan pad. Jika terdapat tangki oksigen mudah alih yang terbuka di sebelah mangsa, jauhkan paip oksigen sekurang-kurangnya 1 meter semasa kejutan diberi.'
            }
          ]
        },
        {
          badge: 'SLIDE 03 / PROSEDUR 4 LANGKAH AED',
          title: 'Langkah Demi Langkah Menggunakan AED',
          lead: 'Sebaik sahaja mesin AED tiba di sisi mangsa, teruskan CPR oleh penyelamat pertama manakala penyelamat kedua mengendalikan AED:',
          layout: 'timeline',
          items: [
            {
              title: 'Langkah 1: Hidupkan AED (Power ON)',
              text: 'Tekan butang kuasa berwarna hijau atau buka penutup mesin AED. Mesin akan mula mengeluarkan arahan suara secara automatik.'
            },
            {
              title: 'Langkah 2: Dedahkan Dada & Lekatkan Pad Elektrod',
              text: 'Buka atau gunting pakaian dada mangsa. Tanggalkan pelapik plastik pad dan lekatkan mengikut gambar rajah pada pad:',
              bullets: [
                '<strong>Pad Pertama (Kanan Atas):</strong> Dilekatkan di bahagian atas kanan dada, betul-betul di bawah tulang selangka kanan.',
                '<strong>Pad Kedua (Kiri Bawah):</strong> Dilekatkan di bahagian sisi kiri bawah dada, beberapa sentimeter di bawah ketiak kiri (di atas garisan rusuk).'
              ]
            },
            {
              title: 'Langkah 3: Analisis Ritma Jantung ("Jauhkan Diri!")',
              text: 'Cucuk penyambung kabel pad ke soket AED (jika belum bersambung). Apabila AED menyebut <em>"Analyzing heart rhythm, do not touch the patient"</em>, hentikan CPR seketika dan pastikan <strong>TIADA SESIAPA menyentuh tubuh mangsa</strong> agar bacaan tepat.'
            },
            {
              title: 'Langkah 4: Beri Kejutan (Jika Diarahkan) & Sambung CPR Serta-Merta',
              text: 'Jika AED mengarahkan <em>"Shock Advised"</em>, periksa dari kepala ke kaki mangsa, jerit dengan kuat <strong>"Saya jauh, anda jauh, semua jauh!"</strong>, lalu tekan butang <strong>SHOCK</strong> (berkelip oren/merah). Sejurus selepas kejutan dilepaskan (atau jika "No Shock Advised"), <strong>SAMBUNG CPR (30:2) SERTA-MERTA</strong> selama 2 minit sehingga AED menganalisis semula.'
            }
          ]
        },
        {
          badge: 'SLIDE 04 / PENGGUNAAN PEDIATRIK & PENJAGAAN',
          title: 'AED Untuk Kanak-Kanak & Tindakan Selepas Kejutan',
          lead: 'Perkara penting yang perlu diketahui mengenai penggunaan AED pada kanak-kanak dan penjagaan selepas mangsa kembali bernafas:',
          layout: 'grid-2',
          items: [
            {
              title: 'Penggunaan Pada Kanak-Kanak (< 8 Tahun / < 25 kg)',
              text: 'Tenaga kejutan perlu dikurangkan untuk tubuh yang lebih kecil.',
              bullets: [
                'Gunakan <strong>Pad Pediatrik</strong> atau aktifkan mod/kunci kanak-kanak (<em>Pediatric Key</em>) jika tersedia pada mesin AED.',
                'Jika hanya pad dewasa yang ada, ia masih boleh digunakan: lekatkan satu pad di tengah dada hadapan dan satu lagi di tengah belakang badan (antara tulang belikat) supaya kedua-dua pad tidak bersentuhan.'
              ]
            },
            {
              title: 'Selepas Mangsa Menunjukkan Tanda Pemulihan',
              text: 'Jangan matikan atau tanggalkan pad AED terlalu awal.',
              bullets: [
                'Jika mangsa mula bernafas normal, letakkan mangsa dalam <strong>Posisi Pemulihan</strong> sambil mengekalkan pad AED terlekat di dada.',
                'Biarkan mesin AED terus hidup untuk memantau ritma jantung sehingga pasukan paramedik mengambil alih.'
              ]
            }
          ],
          callout: 'Ingatan Keselamatan Mutlak: Jangan sekali-kali menyentuh mangsa atau membenarkan orang lain menyentuh mangsa semasa butang SHOCK ditekan kerana arus elektrik bervoltan tinggi boleh mengalir kepada penyelamat.'
        }
      ],
      quiz: [
        {
          question: 'Di manakah kedudukan yang tepat untuk melekatkan dua pad elektrod AED pada dada mangsa dewasa?',
          options: [
            'Kedua-dua pad di bahagian perut',
            'Satu pad di bahagian kanan atas dada (bawah tulang selangka) dan satu lagi di bahagian kiri bawah dada (sisi rusuk bawah ketiak)',
            'Satu pad di dahi dan satu pad di dada',
            'Kedua-dua pad di bahagian belakang badan'
          ],
          correctIndex: 1
        },
        {
          question: 'Apakah tindakan keselamatan yang WAJIB dipastikan semasa AED sedang menganalisis ritma jantung atau memberi kejutan?',
          options: [
            'Terus melakukan tekanan dada semasa kejutan diberi',
            'Memastikan tiada sesiapa menyentuh tubuh mangsa ("Jauhkan diri!")',
            'Menyiram air ke atas pad supaya elektrik lebih kuat',
            'Memegang tangan mangsa untuk menenangkannya'
          ],
          correctIndex: 1
        },
        {
          question: 'Apakah yang perlu dilakukan jika dada mangsa basah akibat peluh atau hujan sebelum melekatkan pad AED?',
          options: [
            'Terus lekatkan pad tanpa mengelap',
            'Lap dada mangsa sehingga kering terlebih dahulu sebelum melekatkan pad',
            'Batalkan penggunaan AED sepenuhnya',
            'Letakkan pad di atas baju mangsa'
          ],
          correctIndex: 1
        },
        {
          question: 'Apakah tindakan serta-merta selepas mesin AED selesai memberikan kejutan elektrik?',
          options: [
            'Matikan AED dan tunggu ambulans',
            'Sambung melakukan CPR serta-merta bermula dengan tekanan dada',
            'Tunggu 5 minit tanpa menyentuh mangsa',
            'Tanggalkan pad elektrod dengan segera'
          ],
          correctIndex: 1
        }
      ]
    }
  ],

  // Ujian Akhir Komprehensif: 15 Soalan (3 daripada setiap modul)
  // Syarat Kelayakan Sijil: >= 80% (sekurang-kurangnya 12 daripada 15 jawapan betul)
  finalExam: [
    {
      question: '1. Apakah maksud huruf "D" dalam prinsip penilaian primer DRABC?',
      options: ['Diagnosis', 'Danger (Bahaya)', 'Defibrillation', 'Duration'],
      correctIndex: 1
    },
    {
      question: '2. Antara berikut, manakah BUKAN sebahagian daripada matlamat 3M pertolongan cemas?',
      options: [
        'Menyelamatkan nyawa',
        'Mengelakkan keadaan bertambah teruk',
        'Membantu pemulihan',
        'Menggantikan rawatan pembedahan hospital'
      ],
      correctIndex: 3
    },
    {
      question: '3. Semasa memeriksa pernafasan mangsa yang tidak sedarkan diri, kita tidak boleh mengambil masa lebih daripada:',
      options: ['10 saat', '30 saat', '45 saat', '60 saat'],
      correctIndex: 0
    },
    {
      question: '4. Apakah tanggungjawab utama ahli pertolongan cemas terhadap maklumat peribadi dan keadaan mangsa?',
      options: [
        'Memuat naik ke media sosial sebagai pengajaran',
        'Menjaga maruah, privasi, dan kerahsiaan mangsa',
        'Menceritakan kepada semua rakan sekerja',
        'Mengabaikan maklumat tersebut'
      ],
      correctIndex: 1
    },
    {
      question: '5. Apabila pasukan paramedik tiba di lokasi, apakah perkara penting yang wajib dilakukan oleh ahli pertolongan cemas?',
      options: [
        'Berlalu pergi tanpa berkata apa-apa',
        'Menyerahkan laporan ringkas tentang kejadian, keadaan mangsa, dan rawatan yang telah diberi',
        'Meminta bayaran daripada paramedik',
        'Mengambil alih tugas pemandu ambulans'
      ],
      correctIndex: 1
    },
    {
      question: '6. Mengapakah ahli pertolongan cemas perlu memakai sarung tangan atau penghalang (PPE) jika ada?',
      options: [
        'Supaya kelihatan bergaya',
        'Untuk melindungi penyelamat dan mangsa daripada risiko jangkitan silang melalui darah atau cecair badan',
        'Untuk mengurangkan suhu badan mangsa',
        'Kerana diarahkan oleh pihak insurans sahaja'
      ],
      correctIndex: 1
    },
    {
      question: '7. Apakah tindakan pertama yang betul apabila merawat luka luaran yang mengalami pendarahan aktif?',
      options: [
        'Sapu serbuk kopi pada luka',
        'Tekan terus (direct pressure) pada luka menggunakan kain atau kasa bersih',
        'Biarkan luka terdedah kepada angin',
        'Ikat bahagian leher mangsa'
      ],
      correctIndex: 1
    },
    {
      question: '8. Berapa lamakah air sejuk yang bersih perlu dialirkan ke atas kulit yang melecur ringan?',
      options: ['2 minit', '5 minit', 'Sekurang-kurangnya 20 minit', '1 jam menggunakan ais'],
      correctIndex: 2
    },
    {
      question: '9. Apabila menghubungi talian kecemasan 999, maklumat manakah yang PALING kritikal untuk disampaikan dahulu?',
      options: [
        'Lokasi tepat kejadian, jenis kecemasan, dan bilangan serta keadaan mangsa',
        'Nombor kad pengenalan pemanggil sahaja',
        'Jenama kenderaan yang terlibat sahaja',
        'Ramalan cuaca pada hari tersebut'
      ],
      correctIndex: 0
    },
    {
      question: '10. Bilakah CPR perlu dimulakan ke atas seorang mangsa dewasa?',
      options: [
        'Apabila mangsa mengadu sakit kepala',
        'Apabila mangsa tidak sedarkan diri dan tidak bernafas secara normal',
        'Apabila mangsa pengsan tetapi masih bernafas kuat',
        'Apabila mangsa mengalami patah jari'
      ],
      correctIndex: 1
    },
    {
      question: '11. Apakah kadar dan kedalaman tekanan dada yang betul bagi CPR dewasa?',
      options: [
        '60–80 tekanan/minit dengan kedalaman 2 cm',
        '100–120 tekanan/minit dengan kedalaman 5–6 cm',
        '140–160 tekanan/minit dengan kedalaman 10 cm',
        '50 tekanan/minit dengan kedalaman 3 cm'
      ],
      correctIndex: 1
    },
    {
      question: '12. Apakah nisbah tekanan dada dan hembusan pernafasan dalam satu kitaran CPR dewasa?',
      options: ['15 : 2', '20 : 2', '30 : 2', '40 : 4'],
      correctIndex: 2
    },
    {
      question: '13. Di manakah posisi yang betul untuk melekatkan dua pad AED pada dada mangsa dewasa?',
      options: [
        'Kanan atas dada dan kiri bawah dada (sisi rusuk)',
        'Kiri atas dada dan kanan bawah dada',
        'Di kedua-dua belah bahu',
        'Di bahagian perut dan peha'
      ],
      correctIndex: 0
    },
    {
      question: '14. Apakah yang mesti dilakukan sebelum menekan butang kejutan (SHOCK) pada mesin AED?',
      options: [
        'Memegang bahu mangsa supaya tidak bergerak',
        'Memastikan tiada sesiapa menyentuh mangsa dan memberi amaran "Semua jauh!"',
        'Menanggalkan kedua-dua pad elektrod',
        'Memberi hembusan pernafasan serentak'
      ],
      correctIndex: 1
    },
    {
      question: '15. Selepas mesin AED selesai memberikan kejutan elektrik, apakah langkah seterusnya?',
      options: [
        'Sambung CPR serta-merta bermula dengan tekanan dada',
        'Cabut bateri AED',
        'Biarkan mangsa selama 10 minit tanpa rawatan',
        'Berikan air minuman kepada mangsa'
      ],
      correctIndex: 0
    }
  ]
};
