/**
 * File data terpusat untuk konten portofolio Naufal Malik Ananta.
 */

export const PROFILE = {
  name: 'Naufal Malik Ananta',
  initials: 'NMA',
  tagline: 'Mahasiswa D3 Teknik Telekomunikasi | Enthusiast Teknologi Informasi & Logistik',
  photoUrl: '/profile.jpg',
  availabilityBadge: 'Terbuka untuk Peluang & Kolaborasi',
  locationShort: 'Probolinggo & Malang, Jawa Timur',
  aboutMe:
    'Mahasiswa D-III Teknik Telekomunikasi Politeknik Negeri Malang yang tertarik pada pengembangan sistem informasi dan operasional logistik. Berpengalaman membangun dan menguji aplikasi web, serta mendukung kegiatan pergudangan berbasis SAP. Teliti, terbiasa mengikuti prosedur dan standar K3, dan mampu bekerja dalam tim projek.',
  quickFacts: [
    { label: 'Program Studi', value: 'D3 Teknik Telekomunikasi' },
    { label: 'IPK / Target Lulus', value: '3,50 • Q3 2026' },
    { label: 'Fokus Minat', value: 'Sistem Informasi & Logistik SAP' },
  ],
};

export const NAV_ITEMS = [
  { id: 'tentang', label: 'Tentang' },
  { id: 'pendidikan', label: 'Pendidikan' },
  { id: 'pengalaman', label: 'Pengalaman' },
  { id: 'kemampuan', label: 'Kemampuan' },
  { id: 'kontak', label: 'Kontak' },
];

export const EDUCATION = [
  {
    id: 'polinema',
    institution: 'Politeknik Negeri Malang',
    period: '2024 - Sekarang',
    major: 'Teknik Elektro — D3 Teknik Telekomunikasi',
    status: 'Aktif',
    highlight: 'IPK 3,5 • Perkiraan lulus Q3 2026',
    description:
      'Menempuh pendidikan vokasi berfokus pada sistem telekomunikasi, pengembangan sistem informasi, jaringan komputer, serta rekayasa teknologi informasi.',
  },
  {
    id: 'sman1-probolinggo',
    institution: 'SMA Negeri 1 Probolinggo',
    period: '2021 - 2024',
    major: 'IPA Teknik',
    status: 'Lulus',
    description:
      'Menyelesaikan pendidikan menengah atas dengan peminatan IPA Teknik serta aktif dalam kegiatan organisasi kepemimpinan siswa.',
  },
  {
    id: 'smpn10-probolinggo',
    institution: 'SMP Negeri 10 Probolinggo',
    period: '2018 - 2021',
    major: 'Sekolah Menengah Pertama',
    status: 'Lulus',
    description:
      'Menempuh pendidikan menengah pertama di Kota Probolinggo sebagai fondasi akademik sebelum melanjutkan ke jenjang SMA.',
  },
  {
    id: 'sdit-probolinggo',
    institution: 'SD Islam Terpadu Probolinggo',
    period: '2012 - 2018',
    major: 'Sekolah Dasar',
    status: 'Lulus',
    description:
      'Menyelesaikan pendidikan dasar dengan pembinaan karakter, kedisiplinan, dan dasar pengetahuan umum.',
  },
];

export const EXPERIENCES = [
  {
    id: 'sis-naro-rebuild',
    category: 'Magang',
    organization: 'PT Saptaindra Sejati Naro Rebuild',
    period: '6 Juli 2026 - 30 Oktober 2026',
    badge: 'Program Magang Industri',
    roles: [
      {
        title: 'Teknologi Informasi',
        tag: 'Posisi 1',
        responsibilities: [
          'Merancang alur sistem data sparepart pada aplikasi e-Catalog untuk setiap hak akses.',
          'Membangun aplikasi e-Catalog berbasis website menggunakan ASP.NET Core dan React.',
          'Mempercepat pengembangan aplikasi e-Catalog menggunakan AI prompt engineering.',
        ],
      },
      {
        title: 'Staff Logistik',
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
    category: 'Organisasi',
    organization: 'UKM Pendidikan dan Penalaran',
    period: 'September 2024 - Desember 2024',
    badge: 'Organisasi Kampus',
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
    category: 'Organisasi',
    organization: 'Majelis Permusyawaratan Kelas',
    period: 'Januari 2022 - Maret 2023',
    badge: 'Organisasi Sekolah',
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
];

export const SKILLS = [
  {
    id: 'skill-1',
    title: 'Laravel dan ASP.NET Core',
    category: 'Teknis',
    icon: 'Code2',
    tag: 'Web Development',
    description:
      'Pengembangan aplikasi web terstruktur dan API untuk sistem informasi maupun aplikasi e-Catalog.',
  },
  {
    id: 'skill-2',
    title: 'PostgreSQL dan Azure SQL',
    category: 'Teknis',
    icon: 'Database',
    tag: 'Database Management',
    description:
      'Perancangan skema basis data relasional, pengelolaan kueri, serta integrasi data aplikasi.',
  },
  {
    id: 'skill-3',
    title: 'UML, ERD, Flowchart',
    category: 'Teknis',
    icon: 'Workflow',
    tag: 'System Design',
    description:
      'Pemodelan alur proses bisnis, arsitektur data, serta perancangan sistem berdasarkan hak akses.',
  },
  {
    id: 'skill-4',
    title: 'AI Tools Utilization',
    category: 'Teknis',
    icon: 'Sparkles',
    tag: 'AI Prompt Engineering',
    description:
      'Pemanfaatan AI dan prompt engineering untuk mempercepat pengembangan aplikasi dan produktivitas.',
  },
  {
    id: 'skill-5',
    title: 'Warehouse Management',
    category: 'Operasional',
    icon: 'PackageCheck',
    tag: 'Logistik & SAP',
    description:
      'Daily Stock Taking di Bin Storage, proses Good Receipt (INK GR), prosedur K3, serta alur logistik SAP.',
  },
  {
    id: 'skill-6',
    title: 'Dokumentasi dan Presentasi',
    category: 'Non-Teknis',
    icon: 'Presentation',
    tag: 'Komunikasi & Riset',
    description:
      'Penyusunan dokumentasi alur sistem/proses bisnis, karya tulis ilmiah, serta penyampaian materi tim.',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'ldk',
    title: 'Latihan Dasar Kepemimpinan',
    issuer: 'Sertifikasi Kepemimpinan & Organisasi',
    year: 'Terverifikasi',
    description:
      'Pelatihan pengembangan karakter kepemimpinan, manajemen organisasi, pengambilan keputusan, serta kerja sama tim dalam lingkungan terstruktur.',
  },
  {
    id: 'alamtri-2026',
    title: 'Alamtri Student Program 2026',
    issuer: 'Program Pengembangan Mahasiswa',
    year: '2026',
    description:
      'Partisipasi dan pencapaian dalam program pengembangan talenta mahasiswa untuk kesiapan industri dan kompetensi profesional.',
  },
];

export const CONTACT = {
  address: 'Jl. Anggrek, Pilang, Kec. Kademangan, Probolinggo, Jawa Timur 67221',
  phoneDisplay: '+62 8515-628-6079',
  whatsappNumber: '6285156286079',
  email: 'naufalmalikananta2@gmail.com',
};
