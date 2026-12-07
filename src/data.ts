import {
  Braces,
  Code2,
  CodeXml,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Instagram,
  Mail,
  MessageCircle,
  Music2,
  PanelsTopLeft,
  Wind,
  Zap,
} from 'lucide-react'

export const portfolio = {
  name: 'Donn14',
  metadata: {
    title: 'Donn14 — Siswa RPL 1 & Web Development',
    description:
      'Portofolio Donn14, siswa RPL 1 SMKS PGRI Wlingi yang sedang menjalani PKL di ARRE TECH (RRTC) dan belajar web development, PHP, serta database.',
    themeColors: {
      dark: '#111214',
      light: '#f6f4f0',
    },
  },
  links: {
    github: 'https://github.com/DonnDwi02',
    repository: 'https://github.com/donyristanto04-hash/Donn14-porto',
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
    allProjects: 'Semua',
    projectFiltersLabel: 'Filter teknologi proyek',
    projectDetailLabel: (title: string) => `Lihat detail ${title}`,
    closeDetailLabel: 'Tutup detail',
    closeDetail: 'Tutup',
    technologiesLabel: 'Teknologi terkait',
    technology: 'Teknologi',
    copyEmail: 'Salin alamat email',
    copiedEmail: 'Alamat email disalin',
    copyEmailFailed: 'Email gagal disalin. Silakan salin alamatnya secara manual.',
    viewProject: 'Lihat Website',
    openProject: 'Buka proyek',
    backToTop: 'Kembali ke atas',
    footerTagline: 'Ruang untuk memperkenalkan diri dan karya.',
    copyright: '©',
  },
  profile: {
    greeting: 'Halo, saya Dony Dwi Ristanto.',
    headline: 'Siswa RPL 1 yang sedang belajar web development.',
    intro: 'Saat ini saya menjalani PKL di ARRE TECH (RRTC).',
    school: 'RPL 1 · SMKS PGRI Wlingi',
    image: '/donn14-profile.webp',
    imageAlt: 'Siluet foto profil Donn14',
    viewProjects: 'Lihat Proyek',
    contact: 'Hubungi Saya',
  },
  about: {
    section: { number: '01', label: 'Tentang', title: 'Tentang Saya' },
    items: [
      {
        title: 'Minat Saat Ini',
        text: 'Saya sedang mempelajari PHP dan database, serta tertarik pada pemecahan masalah (problem solving) dalam pengembangan web.',
      },
      {
        title: 'Tentang Portofolio Ini',
        text: 'Portofolio ini mencatat hal yang sedang saya pelajari dan karya yang saya buat.',
      },
    ],
  },
  journey: {
    section: { number: '02', label: 'Perjalanan', title: 'Pendidikan dan PKL' },
    entries: [
      {
        period: 'Saat ini',
        title: 'RPL 1 · SMKS PGRI Wlingi',
        description: 'Saya sedang menjalani PKL di ARRE TECH (RRTC).',
        technologies: [],
      },
    ],
  },
  skills: {
    section: {
      number: '03',
      label: 'Pembelajaran',
      title: 'Teknologi yang Saya Pelajari',
      description:
        'Daftar ini mencakup teknologi yang saya gunakan maupun pelajari. Saat ini, fokus belajar saya adalah PHP dan database.',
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
        description: 'Bidang yang sedang saya pelajari.',
        items: [
          { name: 'PHP', icon: Code2 },
          { name: 'Database', icon: Database },
        ],
      },
    ],
  },
  projects: {
    section: { number: '04', label: 'Proyek', title: 'Proyek Pilihan' },
    items: [
      {
        id: 'jastip-bydsi',
        number: '01',
        title: 'Jastip byDSI',
        category: 'Proyek Unggulan · Pengembangan Web',
        tagline: 'Luxury Sourcing Concierge',
        description:
          'Situs Jastip byDSI menampilkan layanan personal shopper dan katalog produk, disertai informasi pre-order serta akses pelacakan pesanan.',
        role: 'Peran saya: pengembang dan admin yang mengoperasikan situs.',
        image: '/jastip-bydsi-hero.webp',
        imageAlt:
          'Produk Stanley Quencher warna merah muda yang ditampilkan Jastip byDSI',
        brandImage: '/jastip-bydsi-brand.webp',
        url: 'https://jastip-by-dsi.vercel.app/',
        technologies: ['React'],
      },
    ],
  },
  contacts: {
    section: { number: '05', label: 'Kontak', title: 'Kontak & Profil' },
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
        label: 'Repository portofolio',
        value: 'repo porto Donn14',
        href: 'https://github.com/donyristanto04-hash/Donn14-porto',
        icon: Code2,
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
    { label: 'Beranda', href: '#home' },
    { label: 'Tentang', href: '#about' },
    { label: 'Perjalanan', href: '#journey' },
    { label: 'Teknologi', href: '#skills' },
    { label: 'Proyek', href: '#projects' },
    { label: 'Kontak', href: '#contact' },
  ],
}
