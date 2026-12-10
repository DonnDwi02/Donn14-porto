import {
  Braces,
  Code2,
  CodeXml,
  Database,
  FileCode2,
  GitBranch,
  Github,
  HardDrive,
  Instagram,
  Mail,
  MessageCircle,
  Music2,
  PanelsTopLeft,
  Server,
  Wind,
  Zap,
} from 'lucide-react'

export const portfolio = {
  name: 'Donn14',
  metadata: {
    title: 'Donn14 — Junior Web Developer',
    description:
      'Portofolio Donn14, Junior Web Developer yang sedang menjalani PKL di ARRE TECH (RRTC), mengembangkan web dengan PHP, JavaScript, dan database.',
    themeColors: {
      dark: '#090909',
      light: '#f5f5f4',
    },
  },
  links: {
    github: 'https://github.com/DonnDwi02',
    repository: 'https://github.com/DonnDwi02/Donn14-porto',
  },
  ui: {
    navigationLabel: 'Navigasi utama',
    openMenu: 'Buka menu navigasi',
    closeMenu: 'Tutup menu navigasi',
    githubLabel: 'Kunjungi GitHub DonnDwi02 (DonnTugas)',
    lightTheme: 'Gunakan tema terang',
    darkTheme: 'Gunakan tema gelap',
    lightThemeLabel: 'Terang',
    darkThemeLabel: 'Gelap',
    homeLabel: 'Donn14, kembali ke beranda',
    skipLink: 'Lewati ke konten',
    profileLabel: 'Profil',
    connectLabel: 'Connect',
    allProjects: 'Semua',
    projectFiltersLabel: 'Filter teknologi project',
    projectDetailLabel: (title: string) => `Lihat detail ${title}`,
    projectDetails: 'Lihat detail',
    closeDetailLabel: 'Tutup detail',
    closeDetail: 'Tutup',
    backToProjects: 'Kembali ke proyek',
    projectRole: 'Peran dalam proyek',
    projectStack: 'Teknologi yang digunakan',
    technologiesLabel: 'Teknologi terkait',
    technology: 'Teknologi',
    viewProject: 'Lihat Website',
    openProject: 'Buka project',
    openRepository: 'Lihat repository GitHub',
    backToTop: 'Kembali ke atas',
    footerTagline: 'Ruang untuk memperkenalkan diri dan karya.',
    copyright: '©',
  },
  profile: {
    fullName: 'Dony Dwi Ristanto',
    greeting: 'Salam Kenal Gw Dony Dwi Ristanto',
    headline: 'Junior Web Developer & Business Analist.',
    intro:
      'Seseorang yang tertarik dengan teknologi, analisis data, dan dunia bisnis serta suka mempelajari hal baru.',
    school: 'RPL | SMKS PGRI WLINGI',
    bio: 'Saya seorang web developer muda yang tertarik pada teknologi, analisis data, dan dunia bisnis digital. Saya senang mempelajari hal-hal baru, mengembangkan kemampuan diri, serta mencari pengalaman yang dapat meningkatkan pengetahuan dan keterampilan. Saya juga memiliki minat dalam bidang digital marketing dan pengelolaan bisnis. Saya berusaha menjadi pribadi yang bertanggung jawab, disiplin, dan mampu beradaptasi dengan lingkungan baru.',
    cv: '/cv-dony-dwi-ristanto.pdf',
    downloadCv: 'Unduh CV',
    image: '/donn14-profile.webp',
    imageAlt: 'Siluet foto profil Donn14',
    socialLinks: [
      { label: 'GitHub', href: 'https://github.com/DonnDwi02', icon: Github },
      { label: 'Instagram', href: 'https://www.instagram.com/Donn.144p/', icon: Instagram },
      { label: 'TikTok', href: 'https://www.tiktok.com/@donyristanto14', icon: Music2 },
    ],
    viewProjects: 'Lihat Proyek',
    contact: 'Hubungi Saya',
  },
  about: {
    section: { number: '01', label: 'DISCOVER', title: 'Tentang Saya' },
    personalDetails: [
      { label: 'Nama', value: 'Dony Dwi Ristanto' },
      { label: 'TTL', value: 'Jember, Jawa Timur, Indonesia' },
      { label: 'No. HP', value: '+62 856 4905 9650' },
      { label: 'Email', value: 'donyristanto14@gmail.com' },
      { label: 'Status', value: 'Pelajar RPL' },
      { label: 'Sekolah', value: 'SMKS PGRI WLINGI' },
    ],
    items: [
      {
        title: 'Minat Saat Ini',
        text: 'Saat ini saya memiliki minat dalam bidang analisis data, digital marketing, teknologi AI, dan pengembangan bisnis digital. Saya juga tertarik mempelajari bahasa Inggris serta AI dan automation untuk meningkatkan kemampuan dan menunjang karier di masa depan.',
      },
      {
        title: 'Fokus Karier',
        text: 'Minat utama saya ada di bidang business analist, sementara kemampuan teknis saya saya bangun lewat web development. Saya senang menghubungkan kebutuhan bisnis dengan solusi digital yang bisa dijalankan.',
      },
      {
        title: 'Tentang Portofolio Ini',
        text: 'Portofolio ini mencatat hal yang sedang saya pelajari dan karya yang saya buat.',
      },
    ],
  },
  experience: {
    section: { number: '02', label: 'EXPERIENCE', title: 'Pengalaman Kerja' },
    entries: [
      {
        period: '2026 — 2027',
        title: 'PKL · ARRE TECH (RRTC)',
        description:
          'Menjalani Praktik Kerja Lapangan angkatan 2026/2027 di bidang pengembangan web: membangun antarmuka, logika sisi server, dan pengelolaan basis data.',
        technologies: [],
      },
    ],
  },
  journey: {
    section: { number: '03', label: 'EDUCATION', title: 'Pendidikan' },
    entries: [
      {
        period: '2025 — sekarang',
        title: 'RPL | SMKS PGRI WLINGI',
        description:
          'Kelas XI, menempuh pendidikan SMK jurusan Rekayasa Perangkat Lunak (RPL). Belum ada pengalaman kerja penuh waktu; fokus saat ini belajar dan menjalani PKL.',
        technologies: [],
      },
      {
        period: '2022 — 2025',
        title: 'SMPN WLINGI 02',
        description: 'Melanjutkan pendidikan menengah pertama di SMPN WLINGI 02.',
        technologies: [],
      },
      {
        period: '2016 — 2022',
        title: 'SDN WLINGI 02',
        description: 'Memulai pendidikan dasar di SDN WLINGI 02.',
        technologies: [],
      },
    ],
  },
  funFacts: {
    section: { number: '04', label: 'DI LUAR KODE', title: 'Fun Facts' },
    career: {
      title: 'Rencana setelah lulus',
      text: 'Saya tertarik dengan Business Analysis dan berkesempatan belajar langsung dari kakak yang punya bisnis online shop. Setelah lulus, saya berencana membantu mengembangkan bisnisnya atau mencoba membuka online shop sendiri.',
    },
    games: {
      title: 'Game favorit',
      text: 'Saya memainkan banyak game, tapi beberapa yang paling saya suka adalah:',
      items: ['Mobile Legends: Bang Bang (MLBB)', 'Magic Chess: Go Go (MCGG)', 'Spider-Man: Miles Morales'],
    },
    hobbies: {
      title: 'Hobi',
      items: ['Bermain game', 'Menonton', 'Badminton'],
    },
    music: {
      title: 'Lagu yang sering saya dengarkan',
      items: ['Good Life', 'Multo', 'Magnolia'],
    },
    screen: {
      title: 'Film dan serial favorit',
      items: ['Breaking Bad', 'Better Call Saul', 'Now You See Me'],
    },
  },
  skills: {
    section: {
      number: '04',
      label: 'SKILLS & TOOLS',
      title: 'Tech Stack',
      description:
        'Teknologi yang saya gunakan untuk membangun antarmuka, sisi server, serta mengelola data pada proyek web.',
    },
    groups: [
      {
        title: 'Frontend',
        description: 'Teknologi untuk membangun antarmuka web.',
        items: [
          { name: 'HTML', icon: CodeXml },
          { name: 'CSS', icon: PanelsTopLeft },
          { name: 'JavaScript', icon: Braces },
          { name: 'TypeScript', icon: FileCode2 },
          { name: 'React', icon: Code2 },
          { name: 'Vite', icon: Zap },
          { name: 'Tailwind CSS', icon: Wind },
        ],
      },
      {
        title: 'Peralatan & Alur Kerja',
        description: 'Perangkat untuk mengelola kode dan berkolaborasi.',
        items: [
          { name: 'Git', icon: GitBranch },
          { name: 'GitHub', icon: Github },
        ],
      },
      {
        title: 'Backend & Data',
        description: 'Teknologi untuk logika server dan penyimpanan data.',
        items: [
          { name: 'PHP', icon: Code2 },
          { name: 'Express', icon: Server },
          { name: 'Database', icon: Database },
          { name: 'Supabase', icon: HardDrive },
        ],
      },
    ],
  },
  projects: {
    section: { number: '05', label: 'PORTOFOLIO', title: 'Proyek Pilihan' },
    items: [
      {
        id: 'jastip-bydsi',
        number: '01',
        title: 'Jastip byDSI',
        category: 'Project Unggulan · Pengembangan Web',
        year: 'Mei 2026',
        tagline: 'Luxury Sourcing Concierge',
        description:
          'Situs Jastip byDSI menampilkan layanan personal shopper dan katalog produk, disertai informasi pre-order serta akses pelacakan pesanan.',
        role: 'Peran saya: pengembang dan admin yang mengoperasikan situs.',
        image: '/jastip-bydsi-hero.webp',
        imageAlt:
          'Produk Stanley Quencher warna merah muda yang ditampilkan Jastip byDSI',
        imageWidth: 1200,
        imageHeight: 896,
        url: 'https://jastip-by-dsi.vercel.app/',
        repository: 'https://github.com/DonnProject/jastip-byDSI.git',
        technologies: ['React', 'Express', 'Supabase', 'Tailwind CSS'],
      },
      {
        id: 'donn14-portfolio',
        number: '02',
        title: 'Portofolio Donn14',
        category: 'Project Pribadi · Portofolio Web',
        year: 'Desember 2026',
        tagline: 'Profil, pembelajaran, dan karya',
        description:
          'Situs portofolio pribadi untuk memperkenalkan profil, perjalanan belajar, keterampilan, dan project yang sedang dikembangkan.',
        role: 'Peran saya: merancang dan mengembangkan situs portofolio ini.',
        image: '/donn14-portfolio-preview.webp',
        imageAlt: 'Tampilan halaman utama situs portofolio Donn14',
        imageWidth: 1440,
        imageHeight: 900,
        url: 'https://myportogw-donn.vercel.app/',
        repository: 'https://github.com/DonnDwi02/Donn14-porto',
        technologies: ['React', 'TypeScript', 'Vite'],
      },
    ],
  },
  contacts: {
    section: { number: '06', label: 'GET IN TOUCH', title: 'Hubungi Saya' },
    intro:
      'Hubungi saya melalui email atau WhatsApp. Profil GitHub dan media sosial saya juga tersedia di sini.',
    links: [
      {
        label: 'GitHub',
        value: 'DonnDwi02',
        href: 'https://github.com/DonnDwi02',
        icon: Github,
        external: true,
      },
      {
        label: 'Email',
        value: 'donyristanto14@gmail.com',
        href: 'mailto:donyristanto14@gmail.com',
        icon: Mail,
        external: false,
      },
      {
        label: 'TikTok',
        value: '@donyristanto14',
        href: 'https://www.tiktok.com/@donyristanto14',
        icon: Music2,
        external: true,
      },
      {
        label: 'Instagram',
        value: '@Donn.144p',
        href: 'https://www.instagram.com/Donn.144p/',
        icon: Instagram,
        external: true,
      },
      {
        label: 'Discord',
        value: 'Buka profil Discord',
        href: 'https://discord.com/users/1030042934126592000',
        icon: MessageCircle,
        external: true,
      },
      {
        label: 'WhatsApp',
        value: 'Mulai percakapan',
        href: 'https://wa.me/6285649059650',
        icon: MessageCircle,
        external: true,
        variant: 'whatsapp',
        ariaLabel: 'Mulai percakapan melalui WhatsApp',
      },
    ],
  },
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Fun Facts', href: '#fun-facts' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contacts', href: '#contact' },
  ],
}
