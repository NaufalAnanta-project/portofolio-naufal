/**
 * Data terpusat dwibahasa (Indonesia & Inggris) untuk portofolio Naufal Malik Ananta.
 */

export const SHARED_PROFILE = {
  name: 'Naufal Malik Ananta',
  initials: 'NMA',
  photoUrl: '/profile.jpg',
  website: 'https://portofolio-naufal-ten.vercel.app',
};

export const CONTACT = {
  phoneDisplay: '+62 851-5628-6079',
  whatsappNumber: '6285156286079',
  email: 'naufalmalikananta2@gmail.com',
  website: 'https://portofolio-naufal-ten.vercel.app',
  address: {
    id: 'Jl. Anggrek, Pilang, Kec. Kademangan, Probolinggo, Jawa Timur 67221',
    en: 'Jl. Anggrek, Pilang, Kec. Kademangan, Probolinggo, East Java 67221',
  },
};

export const CONTENT = {
  id: {
    nav: [
      { id: 'tentang', label: 'Tentang' },
      { id: 'pendidikan', label: 'Pendidikan' },
      { id: 'pengalaman', label: 'Pengalaman' },
      { id: 'kemampuan', label: 'Kemampuan' },
      { id: 'projek', label: 'Projek' },
      { id: 'kontak', label: 'Kontak' },
    ],
    navCta: 'Hubungi Saya',
    hero: {
      availabilityBadge: 'Terbuka untuk Peluang & Kolaborasi',
      aboutLabel: 'Tentang Saya',
      aboutMe:
        'Mahasiswa D-III Teknik Telekomunikasi di Politeknik Negeri Malang dengan minat dan pengalaman di bidang pengembangan sistem informasi web, rekayasa IoT, jaringan nirkabel, serta operasional logistik berbasis SAP. Terbiasa membangun aplikasi web menggunakan ASP.NET Core, React, Laravel, dan Node.js, merancang purwarupa mikrokontroler ESP32 dan ESP8266 bersama tim, serta mendukung aktivitas pergudangan sesuai SOP dan standar K3. Didukung oleh literasi AI, ketelitian tinggi, dan kemampuan produksi konten visual.',
      ctaExperience: 'Lihat Pengalaman',
      ctaContact: 'Hubungi Saya',
      locationShort: 'Probolinggo, Jawa Timur',
      summaryTitle: 'Ringkasan Profil',
      quickFacts: [
        { label: 'Program Studi', value: 'D-III Teknik Telekomunikasi' },
        { label: 'IPK / Target Lulus', value: '3,65 • Q3 2027' },
        { label: 'Fokus Minat', value: 'Sistem Informasi & Logistik' },
      ],
    },
    educationSection: {
      eyebrow: '01 // Latar Belakang Akademik',
      title: 'Pendidikan',
      items: [
        {
          id: 'polinema',
          institution: 'Politeknik Negeri Malang',
          period: '2024 - sekarang',
          major: 'Teknik Elektro — D3 Teknik Telekomunikasi',
          status: 'Aktif',
          highlight: 'IPK 3,65 • Perkiraan lulus Q3 2027',
          gradientColors: ['#0B3B8C', '#2563EB', '#06B6D4', '#F59E0B'],
          description:
            'Menempuh pendidikan vokasi berfokus pada sistem telekomunikasi, pengembangan sistem informasi, aplikasi web, serta rekayasa teknologi informasi.',
        },
        {
          id: 'sman1-probolinggo',
          institution: 'SMA Negeri 1 Probolinggo',
          period: '2021 - 2024',
          major: 'IPA Teknik',
          status: 'Lulus',
          highlight: 'Nilai Rata-rata: 87,65',
          gradientColors: ['#5190C8', '#4D92BD', '#0AC903', '#E0ED3E'],
          description:
            'Menyelesaikan pendidikan menengah atas dengan peminatan IPA Teknik serta aktif dalam kegiatan organisasi kepemimpinan siswa.',
        },
        {
          id: 'smpn10-probolinggo',
          institution: 'SMP Negeri 10 Probolinggo',
          period: '2018 - 2021',
          major: 'Sekolah Menengah Pertama',
          status: 'Lulus',
          gradientColors: ['#251890', '#2A1D92', '#8477AA', '#D6B632'],
          description:
            'Menempuh pendidikan menengah pertama di Kota Probolinggo sebagai fondasi akademik sebelum melanjutkan ke jenjang SMA.',
        },
        {
          id: 'sdit-probolinggo',
          institution: 'SD Islam Terpadu Probolinggo',
          period: '2012 - 2018',
          major: 'Sekolah Dasar',
          status: 'Lulus',
          gradientColors: ['#586A6D', '#5C6F73', '#ABD7DE', '#E2E841'],
          description:
            'Menyelesaikan pendidikan dasar dengan pembinaan karakter, kedisiplinan, dan dasar pengetahuan umum.',
        },
      ],
    },
    experienceSection: {
      eyebrow: '02 // Rekam Jejak',
      title: 'Pengalaman Magang & Organisasi',
      tabs: [
        { id: 'all', label: 'Semua' },
        { id: 'internship', label: 'Magang' },
        { id: 'organization', label: 'Organisasi' },
      ],
      items: [
        {
          id: 'sis-naro-rebuild',
          type: 'internship',
          categoryLabel: 'Magang',
          organization: 'PT Saptaindra Sejati Naro Rebuild',
          period: '6 Juli 2026 - 30 Oktober 2026',
          badge: 'Alamtri Student Program',
          gradientColors: ['#084664', '#E9834D', '#E1E27C', '#448A4C'],
          roles: [
            {
              title: 'Teknologi Informasi',
              tag: 'Posisi 1',
              responsibilities: [
                'Merancang alur sistem data sparepart pada aplikasi e-Catalog untuk setiap hak akses.',
                'Membangun aplikasi e-Catalog berbasis web menggunakan ASP.NET Core dan React.',
                'Mempercepat pengembangan aplikasi e-Catalog menggunakan AI prompt engineering.',
              ],
            },
            {
              title: 'Staf Logistik',
              tag: 'Posisi 2',
              responsibilities: [
                'Melaksanakan Daily Stock Taking pada tiap Bin Storage di Warehouse Area.',
                'Membantu tim Warehouse dalam proses Good Receipt material sesuai dengan INK GR.',
                'Mendokumentasi alur proses bisnis logistik serta mempelajari Warehouse Training SAP.',
              ],
            },
          ],
        },
        {
          id: 'ukm-pp',
          type: 'organization',
          categoryLabel: 'Organisasi',
          organization: 'UKM Pendidikan dan Penalaran',
          period: 'September 2024 - Desember 2024',
          badge: 'Organisasi Kampus',
          gradientColors: ['#0003FC', '#0A0CF5', '#6E73AD', '#E0D55D'],
          roles: [
            {
              title: 'Anggota Tim Karya Tulis & Koordinasi',
              tag: 'Organisasi',
              responsibilities: [
                'Merancang dan mempresentasikan hasil karya tulis ilmiah dalam satu tim.',
                'Membagi jobdesc serta mengoordinasikan kebutuhan perlengkapan.',
              ],
            },
          ],
        },
        {
          id: 'mpk',
          type: 'organization',
          categoryLabel: 'Organisasi',
          organization: 'Majelis Permusyawaratan Kelas',
          period: 'Januari 2022 - Maret 2023',
          badge: 'Organisasi Sekolah',
          gradientColors: ['#D90111', '#DA0A15', '#EB6B3A', '#FAD362'],
          roles: [
            {
              title: 'Pengawas & Penyalur Aspirasi Siswa',
              tag: 'Organisasi',
              responsibilities: [
                'Menampung aspirasi siswa dan mengadakan forum diskusi siswa dan guru.',
                'Memantau dan mengevaluasi setiap program kerja yang dijalankan OSIS.',
              ],
            },
          ],
        },
      ],
    },
    skillsSection: {
      eyebrow: '03 // Kompetensi & Prestasi',
      title: 'Kemampuan & Sertifikasi',
      certTitle: 'Daftar Sertifikasi',
      skills: [
        {
          id: 'skill-1',
          title: 'Dasar Framework (Laravel, .NET)',
          category: 'Teknis',
          icon: 'Code2',
          tag: 'Web Development',
          description:
            'Pengembangan aplikasi web menggunakan ASP.NET Core, Laravel, dan React untuk sistem informasi.',
        },
        {
          id: 'skill-11',
          title: 'Backend Real-time dan Basis Data',
          category: 'Teknis',
          icon: 'Database',
          tag: 'Server & Database',
          description:
            'Pengembangan layanan backend dan manajemen basis data menggunakan Node.js, Express, MySQL, PostgreSQL, serta Azure SQL.',
        },
        {
          id: 'skill-9',
          title: 'IoT dan Embedded Systems',
          category: 'Teknis',
          icon: 'Cpu',
          tag: 'Hardware & Kendali Otomatis',
          description:
            'Perancangan purwarupa mikrokontroler dengan load cell HX711, sensor suhu waterproof, relay 5V, servo, LCD 16x2, Blynk IoT, serta loop kendali tertutup.',
        },
        {
          id: 'skill-10',
          title: 'Jaringan Nirkabel, WebRTC dan Analisis QoS',
          category: 'Teknis',
          icon: 'Network',
          tag: 'Telekomunikasi & Wireshark',
          description:
            'Konfigurasi ESP32 Wi-Fi Access Point (UDP), sistem rapat virtual LAN berbasis WebRTC (PeerJS & Socket.IO), serta pengukuran delay QoS dengan Wireshark.',
        },
        {
          id: 'skill-5',
          title: 'UML, ERD, Flowchart',
          category: 'Teknis',
          icon: 'Workflow',
          tag: 'System Modeling',
          description:
            'Pemodelan alur sistem, struktur basis data, serta pemetaan hak akses dan proses bisnis.',
        },
        {
          id: 'skill-2',
          title: 'Literasi dan Adaptasi Tools AI',
          category: 'Teknis',
          icon: 'Sparkles',
          tag: 'AI Prompt Engineering',
          description:
            'Pemanfaatan AI dan prompt engineering untuk mempercepat pengembangan aplikasi serta produktivitas kerja.',
        },
        {
          id: 'skill-3',
          title: 'Analisis dan Pemecahan Masalah',
          category: 'Non-Teknis',
          icon: 'BrainCircuit',
          tag: 'Problem Solving',
          description:
            'Menganalisis kebutuhan sistem, mengidentifikasi kendala operasional, dan merumuskan solusi terstruktur.',
        },
        {
          id: 'skill-7',
          title: 'Dokumentasi dan Presentasi',
          category: 'Non-Teknis',
          icon: 'Presentation',
          tag: 'Komunikasi & Riset',
          description:
            'Penyusunan dokumentasi proses bisnis, karya tulis ilmiah, dan penyampaian presentasi tim.',
        },
        {
          id: 'skill-4',
          title: 'Manajemen Waktu',
          category: 'Non-Teknis',
          icon: 'Clock',
          tag: 'Time Management',
          description:
            'Mengatur prioritas tugas kuliah, pengembangan proyek, serta tanggung jawab operasional secara tepat waktu.',
        },
        {
          id: 'skill-6',
          title: 'Warehouse Management',
          category: 'Operasional',
          icon: 'PackageCheck',
          tag: 'Logistik & SAP',
          description:
            'Daily Stock Taking di Bin Storage, proses Good Receipt (INK GR), kepatuhan SOP & K3, serta alur SAP.',
        },
        {
          id: 'skill-8',
          title: 'Editing Video dan Desain Visual',
          category: 'Kreatif',
          icon: 'Video',
          tag: 'Multimedia & Kreativitas',
          description:
            'Pembuatan video dokumentasi dan konten visual/poster informatif menggunakan CapCut, Adobe Premiere Pro, Canva, serta PicsArt.',
        },
      ],
      certifications: [
        {
          id: 'alamtri-2026',
          title: 'Alamtri Student Program 2026',
          issuer: 'Program Pengembangan Mahasiswa',
          description:
            'Partisipasi dan pencapaian dalam program pengembangan talenta mahasiswa untuk kesiapan industri dan kompetensi profesional.',
        },
        {
          id: 'k3-industri',
          title: 'K3 Umum di Industri',
          issuer: 'Keselamatan & Kesehatan Kerja',
          description:
            'Pemahaman dan penerapan standar Keselamatan dan Kesehatan Kerja (K3) serta kepatuhan SOP di lingkungan kerja industri.',
        },
        {
          id: 'ldk',
          title: 'Latihan Dasar Kepemimpinan',
          issuer: 'Sertifikasi Kepemimpinan & Organisasi',
          description:
            'Pelatihan pengembangan karakter kepemimpinan, manajemen organisasi, pengambilan keputusan, serta kerja sama tim.',
        },
        {
          id: 'volunteer',
          title: 'Student Case Competition',
          issuer: 'Sertifikasi Peserta Kompetisi',
          description:
            'Partisipasi perlombaan Studi Kasus: Pengembangan Industri Pariwisata di Daerah Labuan Bajo.',
        },
        {
          id: 'php-mysql',
          title: 'PHP & MySQL Fundamentals',
          issuer: 'Sertifikasi Pemrograman Web & Basis Data',
          description:
            'Penguasaan dasar pemrograman backend PHP, perancangan struktur tabel, serta pengelolaan kueri basis data relasional MySQL.',
        },
      ],
    },
    projectsSection: {
      eyebrow: '04 // Karya & Implementasi',
      title: 'Projek',
      zoomLabel: 'Klik untuk perbesar',
      demoLabel: 'Lihat Demo',
      repoLabel: 'Kode Sumber',
      inProgressLabel: 'Dalam Proses',
      inProgressCaptureText: 'Dokumentasi & capture projek masih dalam tahap pengerjaan',
      items: [
        {
          id: 'lora-smart-irrigation',
          category: 'Tugas Akhir Kuliah • IoT & LoRa',
          title: 'Sistem Irigasi Otomatis Berbasis LoRa',
          period: 'Dalam Proses',
          inProgress: true,
          imageUrl: '',
          imageAlt: '',
          description:
            'Projek Tugas Akhir kuliah yang saat ini masih berada pada tahap perancangan dan pengembangan. Deskripsi lengkap serta dokumentasi hasil implementasi akan segera diperbarui setelah proses pengujian selesai.',
          techStack: ['LoRa', 'IoT', 'Tugas Akhir', 'Dalam Proses'],
          demoUrl: '',
          repoUrl: '',
        },
        {
          id: 'waretrack-ecatalog',
          category: 'Aplikasi Web • Projek Laporan Magang Kampus',
          title: 'Aplikasi WareTrack Sparepart Management',
          period: '2026',
          imageUrl: '/project-waretrack.jpg',
          imageAlt: 'Tangkapan layar Aplikasi Web WareTrack e-Catalog Sparepart Management',
          description:
            'Pengembangan lanjutan sistem e-Catalog sparepart untuk laporan projek magang kampus yang mengadaptasi proses bisnis pergudangan SAP (DST, TST, PO, dan RO), serta dilengkapi notifikasi otomatis ke Telegram dan Email.',
          techStack: ['Laravel', 'PostgreSQL', 'Telegram Bot API', 'Email Notification'],
          demoUrl: '',
          repoUrl: '',
        },
        {
          id: 'ecatalog-sparepart',
          category: 'Aplikasi Web • Alamtri Student Program',
          title: 'Aplikasi Web e-Catalog Sparepart',
          period: '2026',
          imageUrl: '/project-ecatalog.jpg',
          imageAlt: 'Tangkapan layar Aplikasi Web e-Catalog Sparepart',
          description:
            'Aplikasi e-Catalog berbasis web untuk pengelolaan dan pencarian data sparepart di PT Saptaindra Sejati Naro Rebuild dengan pengaturan alur sistem berdasarkan hak akses pengguna.',
          techStack: ['ASP.NET Core', 'React', 'Azure SQL', 'AI Prompt Engineering'],
          demoUrl: '',
          repoUrl: '',
        },
        {
          id: 'video-bp-logistik',
          category: 'Video Editing • Alamtri Student Program',
          title: 'Video Bisnis Proses Logistik',
          period: '2026',
          imageUrl: '/project-video-bp.jpg',
          imageAlt: 'Proses editing video bisnis proses logistik menggunakan CapCut',
          description:
            'Produksi dan penyuntingan video dokumentasi alur bisnis proses logistik di PT Saptaindra Sejati Naro Rebuild menggunakan CapCut dengan penyusunan timeline multi-track, narasi visual, dan transisi informatif.',
          techStack: ['CapCut', 'Video Editing', 'Storyboarding', 'Dokumentasi Logistik'],
          demoUrl: '',
          repoUrl: '',
        },
        {
          id: 'webrtc-campus-meeting',
          category: 'Aplikasi Web & LAN • Projek Tim',
          title: 'Sistem Rapat Virtual Kampus Berbasis WebRTC',
          period: '2026',
          imageUrl: '/project-webrtc.jpg',
          imageAlt: 'Tangkapan layar Sistem Rapat Virtual Kampus Berbasis WebRTC',
          description:
            'Aplikasi video konferensi yang dibangun bersama tim untuk jaringan LAN kampus Polinema tanpa internet dengan HTTPS self-signed. Mendukung login dosen, kelola dosen & ruangan, join room berpassword, video/audio, chat, dan kick user—lolos 15 skenario uji fungsional dengan rata-rata delay 3,38 ms di Wireshark (jauh di bawah batas ITU-T G.114 150 ms).',
          techStack: ['WebRTC & PeerJS', 'Node.js & Express', 'Socket.IO', 'MySQL'],
          demoUrl: '',
          repoUrl: '',
        },
        {
          id: 'esp32-ap-walkie-talkie',
          category: 'Telekomunikasi & Jaringan • Projek Tim',
          title: 'ESP32 Access Point untuk Komunikasi Darurat',
          period: '2025',
          imageUrl: '/project-esp32-ap.png',
          imageAlt: 'Diagram blok ESP32 WROOM-32U Access Point komunikasi darurat menggunakan UDP',
          description:
            'Projek tim berupa sistem walkie-talkie antar-HP lewat Wi-Fi ESP32 WROOM-32U berantena 8 dBi tanpa internet. Alurnya mencakup perekaman dan kompresi suara di HP pengirim, pengiriman paket UDP, lalu diteruskan oleh ESP32 ke HP penerima untuk diputar secara langsung.',
          techStack: ['ESP32 WROOM-32U', 'Antena 8 dBi', 'Wi-Fi AP', 'UDP Audio Packet'],
          demoUrl: '',
          repoUrl: '',
        },
        {
          id: 'esp32-temp-control',
          category: 'IoT & Kendali Otomatis • Projek Tim',
          title: 'Sistem Kendali Suhu Otomatis Berbasis ESP32',
          period: '2025',
          imageUrl: '/project-esp32-temp.jpg',
          imageAlt: 'Skema rangkaian Fritzing sistem kendali suhu otomatis berbasis ESP32',
          description:
            'Purwarupa kendali suhu otomatis yang dibangun bersama tim menggunakan ESP32, probe sensor suhu waterproof, relay 5V satu saluran, dan 4 LED indikator. Relay dan LED menyala atau mati otomatis mengikuti ambang suhu melalui loop kendali tertutup lokal tanpa cloud.',
          techStack: ['ESP32', 'Waterproof Temp Probe', 'Relay 5V', 'Closed-Loop Control'],
          demoUrl: '',
          repoUrl: '',
        },
        {
          id: 'dump-truck-load-monitor',
          category: 'IoT & Embedded Systems • Projek Tim',
          title: 'Prototipe Monitoring Beban Angkut Dump Truk',
          period: '2025',
          imageUrl: '/project-dumptruck.jpg',
          imageAlt: 'Skema rangkaian Fritzing prototipe monitoring beban angkut dump truk',
          description:
            'Dikembangkan bersama tim sebagai prototipe pemantau beban angkut untuk mencegah overloading (simulasi truk pasir mainan). Menggunakan NodeMCU ESP8266, load cell + HX711, LCD 16x2, servo sebagai palang, serta Blynk untuk monitoring via HP.',
          techStack: ['NodeMCU ESP8266', 'Load Cell & HX711', 'Blynk IoT', 'Servo & LCD 16x2'],
          demoUrl: '',
          repoUrl: '',
        },
      ],
    },
    contactSection: {
      eyebrow: '05 // Terhubung Langsung',
      title: 'Kontak & Kolaborasi',
      labels: {
        location: 'Lokasi',
        phone: 'Telepon / WhatsApp',
        whatsappAction: 'Chat via WhatsApp',
        email: 'Email',
        copyEmail: 'Salin Email',
        copied: 'Email Tersalin!',
        sendEmail: 'Kirim Email',
        formTitle: 'Kirim Pesan Cepat',
        formSubtitle: 'Isi formulir ini lalu kirim langsung melalui email atau WhatsApp.',
        formBadge: 'Responsif & Interaktif',
        nameLabel: 'Nama Lengkap',
        namePlaceholder: 'Contoh: Budi Santoso',
        emailLabel: 'Alamat Email',
        emailPlaceholder: 'nama@perusahaan.com',
        subjectLabel: 'Subjek (Opsional)',
        subjectPlaceholder: 'Contoh: Peluang Magang / Kolaborasi Proyek',
        messageLabel: 'Pesan',
        messagePlaceholder: 'Tuliskan pesan atau keperluan Anda di sini...',
        submitBtn: 'Kirim Pesan',
        formNote: '*Pesan dikirim via WhatsApp / Email Anda',
        errorMsg: 'Mohon lengkapi nama, email, dan pesan Anda terlebih dahulu.',
        successTitle: 'Pesan Siap Dikirim!',
        successDescPrefix: 'Terima kasih,',
        successDescSuffix: 'Pilih kanal di bawah ini untuk meneruskan pesan Anda secara langsung:',
        openWa: 'Buka di WhatsApp',
        openMail: 'Buka Aplikasi Email',
        writeNew: 'Tulis Pesan Baru',
      },
    },
    footer: {
      tagline: 'Data terakhir diperbarui: 21 Desember 2026',
      backToTop: 'Kembali ke atas',
    },
  },

  en: {
    nav: [
      { id: 'tentang', label: 'About' },
      { id: 'pendidikan', label: 'Education' },
      { id: 'pengalaman', label: 'Experience' },
      { id: 'kemampuan', label: 'Skills' },
      { id: 'projek', label: 'Projects' },
      { id: 'kontak', label: 'Contact' },
    ],
    navCta: 'Contact Me',
    hero: {
      availabilityBadge: 'Open to Opportunities & Collaboration',
      tagline: 'D-III Telecommunication Engineering Student | IT & Logistics Enthusiast',
      aboutLabel: 'About Me',
      aboutMe:
        'D-III Telecommunication Engineering student at Politeknik Negeri Malang with hands-on experience in web information systems, IoT engineering, wireless networking, and SAP-based logistics operations. Skilled in building web applications with ASP.NET Core, React, Laravel, and Node.js, developing collaborative ESP32 and ESP8266 prototypes, and supporting warehouse workflows under strict SOP and K3 safety standards. Complemented by AI literacy, strong attention to detail, and visual content production.',
      ctaExperience: 'View Experience',
      ctaContact: 'Contact Me',
      locationShort: 'Probolinggo & Malang, East Java',
      summaryTitle: 'Profile Summary',
      quickFacts: [
        { label: 'Study Program', value: 'D-III Telecommunication Eng.' },
        { label: 'GPA / Graduation', value: '3.65 • Est. Q3 2027' },
        { label: 'Focus Areas', value: 'Info Systems & SAP Logistics' },
      ],
    },
    educationSection: {
      eyebrow: '01 // Academic Background',
      title: 'Education',
      subtitle: 'Formal educational journey from primary school through vocational higher education.',
      items: [
        {
          id: 'polinema',
          institution: 'Politeknik Negeri Malang',
          period: '2024 - Present',
          major: 'Electrical Engineering — D-III Telecommunication Engineering',
          status: 'Active',
          highlight: 'GPA: 3.65 • Expected graduation Q3 2027',
          gradientColors: ['#0B3B8C', '#2563EB', '#06B6D4', '#F59E0B'],
          description:
            'Pursuing vocational engineering studies focused on telecommunication systems, information systems development, web applications, and IT engineering.',
        },
        {
          id: 'sman1-probolinggo',
          institution: 'SMA Negeri 1 Probolinggo',
          period: '2021 - 2024',
          major: 'Science-Technical Major',
          status: 'Graduated',
          highlight: 'Average Grade: 87,65',
          gradientColors: ['#5190C8', '#4D92BD', '#0AC903', '#E0ED3E'],
          description:
            'Completed senior high school in the Science-Technical track while actively participating in student leadership governance.',
        },
        {
          id: 'smpn10-probolinggo',
          institution: 'SMP Negeri 10 Probolinggo',
          period: '2018 - 2021',
          major: 'Junior High School',
          status: 'Graduated',
          gradientColors: ['#251890', '#2A1D92', '#8477AA', '#D6B632'],
          description:
            'Completed junior secondary education in Probolinggo City as an academic foundation prior to senior high school.',
        },
        {
          id: 'sdit-probolinggo',
          institution: 'SD Islam Terpadu Probolinggo',
          period: '2012 - 2018',
          major: 'Elementary School',
          status: 'Graduated',
          gradientColors: ['#586A6D', '#5C6F73', '#ABD7DE', '#E2E841'],
          description:
            'Completed primary education with strong character building, discipline, and foundational general knowledge.',
        },
      ],
    },
    experienceSection: {
      eyebrow: '02 // Track Record',
      title: 'Program & Organization Experience',
      tabs: [
        { id: 'all', label: 'All' },
        { id: 'internship', label: 'Internship' },
        { id: 'organization', label: 'Organizations' },
      ],
      items: [
        {
          id: 'sis-naro-rebuild',
          type: 'internship',
          categoryLabel: 'Internship',
          organization: 'PT Saptaindra Sejati Naro Rebuild',
          period: 'July 6, 2026 – October 30, 2026',
          badge: 'Alamtri Student Program',
          gradientColors: ['#084664', '#E9834D', '#E1E27C', '#448A4C'],
          roles: [
            {
              title: 'Information Technology',
              tag: 'Role 1',
              responsibilities: [
                'Designed the spare parts data system flow in e-Catalog application for each access right.',
                'Built a web-based e-Catalog application using ASP.NET Core and React.',
                'Accelerated e-Catalog application development using AI prompt engineering.',
              ],
            },
            {
              title: 'Logistics Staff',
              tag: 'Role 2',
              responsibilities: [
                'Carried out Daily Stock Taking for each Bin Storage in the Warehouse Area.',
                'Assisted the Warehouse team in Goods Receipt process for materials according to INK GR.',
                'Documented logistics business process flows and studied SAP Warehouse Training.',
              ],
            },
          ],
        },
        {
          id: 'ukm-pp',
          type: 'organization',
          categoryLabel: 'Organization',
          organization: 'UKM Pendidikan dan Penalaran',
          period: 'September 2024 – December 2024',
          badge: 'Campus Organization',
          gradientColors: ['#0003FC', '#0A0CF5', '#6E73AD', '#E0D55D'],
          roles: [
            {
              title: 'Scientific Writing & Coordination Member',
              tag: 'Organization',
              responsibilities: [
                'Designed and presented the results of a team-written scientific paper.',
                'Assigned job descriptions and coordinated equipment needs.',
              ],
            },
          ],
        },
        {
          id: 'mpk',
          type: 'organization',
          categoryLabel: 'Organization',
          organization: 'Majelis Permusyawaratan Kelas',
          period: 'January 2022 – March 2023',
          badge: 'Student Council Assembly',
          gradientColors: ['#D90111', '#DA0A15', '#EB6B3A', '#FAD362'],
          roles: [
            {
              title: 'Student Aspirations & Oversight',
              tag: 'Organization',
              responsibilities: [
                'Collected student aspirations and held discussions between students and teachers.',
                'Monitored and evaluated each work program run by OSIS (the student council).',
              ],
            },
          ],
        },
      ],
    },
    skillsSection: {
      eyebrow: '03 // Competencies & Credentials',
      title: 'Skills & Certifications',
      subtitle:
        'Capabilities spanning web frameworks, AI literacy, SAP warehouse operations, and team communication.',
      certTitle: 'Certifications List',
      skills: [
        {
          id: 'skill-1',
          title: 'Basics Frameworks (Laravel, .NET)',
          category: 'Technical',
          icon: 'Code2',
          tag: 'Web Development',
          description:
            'Building and testing web applications using ASP.NET Core, Laravel, and React for information systems.',
        },
        {
          id: 'skill-11',
          title: 'Real-Time Backend & Databases (Node.js, MySQL, PostgreSQL)',
          category: 'Technical',
          icon: 'Database',
          tag: 'Server & Database',
          description:
            'Developing backend services and managing relational databases with Node.js, Express, MySQL, PostgreSQL, and Azure SQL.',
        },
        {
          id: 'skill-9',
          title: 'IoT & Embedded Systems (ESP32, ESP8266)',
          category: 'Technical',
          icon: 'Cpu',
          tag: 'Hardware & Automation',
          description:
            'Building microcontroller prototypes with HX711 load cells, waterproof temperature probes, 5V relays, servos, 16x2 LCDs, Blynk IoT, and local closed-loop control.',
        },
        {
          id: 'skill-10',
          title: 'Wireless Networking, WebRTC & QoS Analysis',
          category: 'Technical',
          icon: 'Network',
          tag: 'Telecom & Wireshark',
          description:
            'Configuring offline ESP32 Wi-Fi Access Points (UDP), LAN WebRTC conferencing (PeerJS & Socket.IO), and measuring network QoS delay using Wireshark.',
        },
        {
          id: 'skill-5',
          title: 'UML, ERD, Flowchart',
          category: 'Technical',
          icon: 'Workflow',
          tag: 'System Modeling',
          description:
            'Modeling system flows, relational database structures, access rights, and business processes.',
        },
        {
          id: 'skill-2',
          title: 'AI Tools Literacy and Adaptation',
          category: 'Technical',
          icon: 'Sparkles',
          tag: 'AI Prompt Engineering',
          description:
            'Applying AI tools and prompt engineering to accelerate application development and workflow efficiency.',
        },
        {
          id: 'skill-3',
          title: 'Analytical and Problem-Solving',
          category: 'Soft Skill',
          icon: 'BrainCircuit',
          tag: 'Problem Solving',
          description:
            'Analyzing system requirements, diagnosing operational bottlenecks, and delivering structured solutions.',
        },
        {
          id: 'skill-7',
          title: 'Documentation and Presentation',
          category: 'Soft Skill',
          icon: 'Presentation',
          tag: 'Communication',
          description:
            'Writing clear business process documentation, scientific papers, and delivering team presentations.',
        },
        {
          id: 'skill-4',
          title: 'Time Management',
          category: 'Soft Skill',
          icon: 'Clock',
          tag: 'Time Management',
          description:
            'Prioritizing academic coursework, project deliverables, and operational responsibilities on schedule.',
        },
        {
          id: 'skill-6',
          title: 'Warehouse Management',
          category: 'Operations',
          icon: 'PackageCheck',
          tag: 'Logistics & SAP',
          description:
            'Daily Stock Taking in Bin Storage, Goods Receipt (INK GR), SOP & K3 compliance, and SAP workflows.',
        },
        {
          id: 'skill-8',
          title: 'Video Editing & Visual Design (CapCut, Premiere Pro, Canva, PicsArt)',
          category: 'Creative',
          icon: 'Video',
          tag: 'Multimedia & Creativity',
          description:
            'Producing business process documentation videos and informative posters/visuals using CapCut, Adobe Premiere Pro, Canva, and PicsArt.',
        },
      ],
      certifications: [
        {
          id: 'alamtri-2026',
          title: 'Alamtri Student Program 2026',
          issuer: 'Student Talent Development Program',
          year: '2026',
          description:
            'Selected participant in a student talent development program focused on industry readiness and professional competencies.',
        },
        {
          id: 'k3-industri',
          title: 'General K3 in Industry',
          issuer: 'Occupational Health & Safety',
          year: 'Verified',
          description:
            'Understanding and implementation of Occupational Health & Safety (K3) standards and SOP compliance in industrial environments.',
        },
        {
          id: 'ldk',
          title: 'Basic Leadership Training',
          issuer: 'Leadership & Organization Certification',
          year: 'Verified',
          description:
            'Training in leadership character development, organizational management, decision-making, and teamwork.',
        },
        {
          id: 'php-mysql',
          title: 'PHP & MySQL Fundamentals',
          issuer: 'Web Programming & Database Certification',
          description:
            'Foundational mastery of PHP backend programming, relational schema design, and MySQL database queries.',
        },
      ],
    },
    projectsSection: {
      eyebrow: '04 // Works & Implementation',
      title: 'Projects',
      subtitle:
        'Practical implementation of information systems development and web engineering skills.',
      previewLabel: 'Application Screenshot',
      zoomLabel: 'Click to enlarge',
      demoLabel: 'Live Demo',
      repoLabel: 'Source Code',
      inProgressLabel: 'In Progress',
      inProgressCaptureText: 'Project documentation & capture are currently in progress',
      items: [
        {
          id: 'lora-smart-irrigation',
          category: 'Final Year Project • IoT & LoRa',
          title: 'LoRa-Based Automatic Irrigation System',
          period: 'In Progress',
          inProgress: true,
          imageUrl: '',
          imageAlt: '',
          description:
            'Undergraduate final year project currently in the design and development phase. Full description and implementation results will be updated once testing is complete.',
          techStack: ['LoRa', 'IoT', 'Final Project', 'In Progress'],
          demoUrl: '',
          repoUrl: '',
        },
        {
          id: 'waretrack-ecatalog',
          category: 'Web Application • Campus Internship Report Project',
          title: 'WareTrack — e-Catalog Spare Parts Management',
          period: '2026',
          imageUrl: '/project-waretrack.jpg',
          imageAlt: 'Screenshot of WareTrack e-Catalog Spare Parts Management Web Application',
          description:
            'An extended spare parts e-Catalog system developed for my campus internship project report, adapting SAP warehouse business processes (DST, TST, PO, and RO) with automated Telegram and Email notifications.',
          techStack: ['Laravel', 'PostgreSQL', 'Telegram Bot API', 'Email Notification'],
          demoUrl: '',
          repoUrl: '',
        },
        {
          id: 'ecatalog-sparepart',
          category: 'Web Application • Alamtri Student Program',
          title: 'e-Catalog Spare Parts Web Application',
          period: '2026',
          imageUrl: '/project-ecatalog.jpg',
          imageAlt: 'Screenshot of e-Catalog Spare Parts Web Application',
          description:
            'A web-based e-Catalog application for managing and browsing spare parts data at PT Saptaindra Sejati Naro Rebuild with structured workflows for each user access right.',
          techStack: ['ASP.NET Core', 'React', 'Azure SQL', 'AI Prompt Engineering'],
          demoUrl: '',
          repoUrl: '',
        },
        {
          id: 'video-bp-logistik',
          category: 'Video Editing • Alamtri Student Program',
          title: 'Logistics Business Process Video',
          period: '2026',
          imageUrl: '/project-video-bp.jpg',
          imageAlt: 'Editing logistics business process video in CapCut',
          description:
            'Produced and edited a visual documentation video of the logistics business process during my internship at PT Saptaindra Sejati Naro Rebuild using CapCut with multi-track timelines, visual cues, and clean transitions.',
          techStack: ['CapCut', 'Video Editing', 'Storyboarding', 'Logistics Documentation'],
          demoUrl: '',
          repoUrl: '',
        },
        {
          id: 'webrtc-campus-meeting',
          category: 'Web App & LAN Networking • Team Project',
          title: 'WebRTC-Based Campus Virtual Meeting System',
          period: '2026',
          imageUrl: '/project-webrtc.jpg',
          imageAlt: 'Screenshot of WebRTC-Based Campus Virtual Meeting System',
          description:
            'A team-built video conferencing app running on the Polinema campus LAN without internet using self-signed HTTPS. Features lecturer login, lecturer & room management, password-protected rooms, video/audio, chat, and kick user—passing all 15 functional test scenarios with a 3.38 ms average Wireshark delay (well under ITU-T G.114 150 ms limit).',
          techStack: ['WebRTC & PeerJS', 'Node.js & Express', 'Socket.IO', 'MySQL'],
          demoUrl: '',
          repoUrl: '',
        },
        {
          id: 'esp32-ap-walkie-talkie',
          category: 'Telecommunications & Networking • Team Project',
          title: 'ESP32 Access Point for Emergency Communication',
          period: '2025',
          imageUrl: '/project-esp32-ap.png',
          imageAlt: 'Block diagram of ESP32 WROOM-32U Access Point emergency communication over UDP',
          description:
            'A team project implementing phone-to-phone walkie-talkie communication over an ESP32 WROOM-32U Wi-Fi Access Point with an 8 dBi antenna, operating completely offline. The sender records and compresses audio into UDP packets, which the ESP32 relays directly to the receiving phone.',
          techStack: ['ESP32 WROOM-32U', '8 dBi Antenna', 'Wi-Fi AP', 'UDP Audio Packet'],
          demoUrl: '',
          repoUrl: '',
        },
        {
          id: 'esp32-temp-control',
          category: 'IoT & Automation • Team Project',
          title: 'ESP32-Based Automatic Temperature Control System',
          period: '2025',
          imageUrl: '/project-esp32-temp.jpg',
          imageAlt: 'Fritzing circuit diagram for ESP32-based automatic temperature control system',
          description:
            'A team-built automatic temperature control prototype using an ESP32, a waterproof temperature probe, a single-channel 5V relay, and 4 indicator LEDs. The relay and LEDs switch automatically based on temperature thresholds via a local closed-loop controller without cloud dependency.',
          techStack: ['ESP32', 'Waterproof Temp Probe', 'Relay 5V', 'Closed-Loop Control'],
          demoUrl: '',
          repoUrl: '',
        },
        {
          id: 'dump-truck-load-monitor',
          category: 'IoT & Embedded Systems • Team Project',
          title: 'Dump Truck Load Monitoring Prototype',
          period: '2025',
          imageUrl: '/project-dumptruck.jpg',
          imageAlt: 'Fritzing circuit diagram for dump truck load monitoring prototype',
          description:
            'Built collaboratively in a team to monitor truck load weight and prevent overloading (simulated with a toy dump truck). Integrates NodeMCU ESP8266, a load cell with HX711, 16x2 LCD, a servo barrier, and Blynk mobile monitoring—keeping the barrier closed and showing an LCD alert when overloaded.',
          techStack: ['NodeMCU ESP8266', 'Load Cell & HX711', 'Blynk IoT', 'Servo & LCD 16x2'],
          demoUrl: '',
          repoUrl: '',
        },
      ],
    },
    contactSection: {
      eyebrow: '05 // Get In Touch',
      title: 'Contact & Collaboration',
      subtitle:
        'Feel free to reach out via WhatsApp, email, or the interactive message form below.',
      labels: {
        location: 'Location',
        phone: 'Phone / WhatsApp',
        whatsappAction: 'Chat on WhatsApp',
        email: 'Email',
        copyEmail: 'Copy Email',
        copied: 'Email Copied!',
        sendEmail: 'Send Email',
        formTitle: 'Send a Quick Message',
        formSubtitle: 'Fill out this form and send it directly via email or WhatsApp.',
        formBadge: 'Responsive & Interactive',
        nameLabel: 'Full Name',
        namePlaceholder: 'e.g. John Doe',
        emailLabel: 'Email Address',
        emailPlaceholder: 'name@company.com',
        subjectLabel: 'Subject (Optional)',
        subjectPlaceholder: 'e.g. Internship Opportunity / Project Collaboration',
        messageLabel: 'Message',
        messagePlaceholder: 'Write your message or inquiry here...',
        submitBtn: 'Send Message',
        formNote: '*Messages are sent via your WhatsApp / Email app',
        errorMsg: 'Please fill in your name, email, and message first.',
        successTitle: 'Message Ready to Send!',
        successDescPrefix: 'Thank you,',
        successDescSuffix: 'Choose a channel below to forward your message directly:',
        openWa: 'Open in WhatsApp',
        openMail: 'Open Email App',
        writeNew: 'Write Another Message',
      },
    },
    footer: {
      tagline: 'Last updated: December 21, 2026',
      backToTop: 'Back to top',
    },
  },
};
