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
import smkLogo from './assets/portfolio/smk-logo-128.webp'
import smkLogo2x from './assets/portfolio/smk-logo-192.webp'
import smpLogo from './assets/portfolio/smp-negeri-2-wlingi-128.webp'
import smpLogo2x from './assets/portfolio/smp-negeri-2-wlingi-192.webp'
import tutWuriLogo from './assets/portfolio/tut-wuri-handayani-128.webp'
import tutWuriLogo2x from './assets/portfolio/tut-wuri-handayani-192.webp'
import musicMagnolia from './assets/portfolio/music-magnolia.webp'
import musicMulto from './assets/portfolio/music-multo.webp'
import musicHer from './assets/portfolio/music-her.webp'
import musicGoodLife from './assets/portfolio/music-good-life.webp'
import musicToTheBone from './assets/portfolio/music-to-the-bone.jpg'
import magnoliaAudio from './assets/music/magnolia.mp3'
import multoAudio from './assets/music/multo.mp3'
import toTheBoneAudio from './assets/music/to-the-bone.mp3'
import herAudio from './assets/music/her.mp3'
import goodLifeAudio from './assets/music/good-life.mp3'

export type ChorusEffect = {
  theme: 'bloom' | 'echo' | 'tide' | 'sky' | 'city'
  // Seconds in the supplied recordings. Each accent lights up one lyric line.
  sections: [start: number, end: number, ...accents: number[]][]
}

export const portfolio = {
  name: 'Donn14',
  metadata: {
    title: 'Donn14 — Calon Business Analyst',
    description:
      'Portofolio Dony Dwi Ristanto, pelajar RPL yang berfokus pada Business Analysis dengan bekal web development dan pengalaman membangun website.',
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
      'Saya tertarik memahami kebutuhan bisnis dan menghubungkannya dengan solusi digital. Web development menjadi bekal teknis saya untuk membangun dan mengelola website.',
    school: 'SMKS PGRI WLINGI',
    bio: 'Saya pelajar Rekayasa Perangkat Lunak yang berfokus mengembangkan diri di bidang Business Analysis. Ketertarikan pada teknologi dan web development menjadi bekal untuk memahami bagaimana solusi digital dapat membantu kebutuhan bisnis. Saya senang mempelajari hal baru, mengembangkan kemampuan, dan mencari pengalaman yang relevan.',
    cv: '/cv-dony-dwi-ristanto.pdf',
    downloadCv: 'Unduh CV',
    image: '/donn14-profile-v1.webp',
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
        text: 'Fokus karier saya adalah Business Analysis. Saya juga tertarik pada analisis data, digital marketing, AI, dan pengembangan bisnis digital, serta terus belajar untuk memahami cara teknologi dapat mendukung kebutuhan bisnis.',
      },
      {
        title: 'Fokus Karier',
        text: 'Saya ingin berkarier di bidang Business Analysis. Kemampuan web development yang saya pelajari menjadi bekal teknis untuk memahami dan menghubungkan kebutuhan bisnis dengan solusi digital.',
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
        title: 'SMKS PGRI WLINGI',
        logo: smkLogo,
        logo2x: smkLogo2x,
        logoAlt: 'Logo SMKS PGRI Wlingi',
        description:
          'Kelas XI, menempuh pendidikan SMK jurusan Rekayasa Perangkat Lunak (RPL). Belum ada pengalaman kerja penuh waktu; fokus saat ini belajar dan menjalani PKL.',
        technologies: [],
      },
      {
        period: '2022 — 2025',
        title: 'SMP NEGERI 2 WLINGI',
        logo: smpLogo,
        logo2x: smpLogo2x,
        logoAlt: 'Logo SMP Negeri 2 Wlingi',
        description: 'Melanjutkan pendidikan menengah pertama di SMPN WLINGI 02.',
        technologies: [],
      },
      {
        period: '2016 — 2022',
        title: 'SDN WLINGI 02',
        logo: tutWuriLogo,
        logo2x: tutWuriLogo2x,
        logoAlt: 'Logo Tut Wuri Handayani',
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
      tracks: [
        {
          title: 'Magnolia',
          artist: 'Magnolia Celebration',
          audio: magnoliaAudio,
          lyricsId: 10446731,
          effect: {
            theme: 'bloom',
            sections: [
              [9.6, 31.79, 11.9, 22.4, 28.4],
              [57.09, 71.71, 59.8, 66.8],
              [103.4, 115.6, 106.1, 112.2],
              [117.78, 145.82, 120, 128, 133.5, 144.2],
              [152.75, 175.23, 158.4, 163, 173.5],
              [186.25, 200.6, 188, 193.3, 197.6],
              [208.28, 216.5, 210.2, 214.3],
              [230.73, 245, 233.8, 239.2],
            ],
          } satisfies ChorusEffect,
          cover: musicMagnolia,
          color: '#d6a34a',
          aura: '#c44350',
          driftSeconds: 13,
          duration: 256,
        },
        {
          title: 'Multo',
          artist: 'Cup of Joe',
          audio: multoAudio,
          lyricsId: 16638952,
          effect: {
            theme: 'echo',
            sections: [
              [59.78, 78.06, 62, 71.1, 76.1],
              [96.67, 110.6, 100.1, 108.4],
              [115.06, 128.73, 116.6, 121.8, 125.7],
              [133.36, 184.09, 134.9, 145.1, 148.3, 155.6, 159.9, 168.7, 172.3, 181],
              [188.89, 208.44, 190.2, 200.1, 203.9],
              [212.62, 227.1, 214, 222.7],
            ],
          } satisfies ChorusEffect,
          cover: musicMulto,
          color: '#e56068',
          aura: '#753058',
          driftSeconds: 17,
          duration: 240,
        },
        {
          title: 'To The Bone',
          artist: 'Pamungkas',
          audio: toTheBoneAudio,
          lyricsId: 12606394,
          effect: {
            theme: 'tide',
            sections: [
              [34.26, 41.37, 36, 40.2],
              [58.69, 75.87, 60.4, 64.1, 71],
              [105.06, 135.64, 106.6, 109.9, 116.8, 120.1, 130.2],
              [144.97, 162.93, 147, 160.4],
              [172.97, 193.43, 174.8, 178, 184.9, 188.3, 191.5],
              [200.34, 215.82, 202.1, 208.8, 212.7],
              [241.96, 275.58, 243.6, 247.2, 253.6, 257.5, 268],
              [282.57, 295.94, 284, 290.4],
              [309.07, 328.95, 311.2, 317.9, 324.9],
              [336.51, 346.73, 338.6, 345.1],
            ],
          } satisfies ChorusEffect,
          cover: musicToTheBone,
          color: '#92b4ce',
          aura: '#c99745',
          driftSeconds: 16,
          duration: 353,
        },
        {
          title: 'Her',
          artist: 'JVKE',
          audio: herAudio,
          lyricsId: 22062931,
          effect: {
            theme: 'sky',
            sections: [
              [31.7, 44.94, 33.43, 40.2],
              [51.28, 60.06, 53.55],
              [111.7, 124.98, 113.43, 120.2],
              [131.28, 137.43, 133.55],
              [144.67, 158.36, 146.85, 153.43],
            ],
          } satisfies ChorusEffect,
          cover: musicHer,
          color: '#e5836c',
          aura: '#dcb477',
          driftSeconds: 15,
          duration: 171,
        },
        {
          title: 'Good Life',
          artist: 'G-Eazy, Kehlani',
          audio: goodLifeAudio,
          lyricsId: 1017440,
          effect: {
            theme: 'city',
            sections: [
              [0.46, 15.69, 2.6, 9.1, 14.4],
              [22.44, 34.69, 24.1, 27.1, 32.3],
              [45.22, 53.87, 46.8, 52.6],
              [69.2, 84.32, 71.3, 77.4, 83],
              [90.75, 103.47, 92.6, 95.9, 101.3],
              [137.83, 152.97, 140.2, 146.2, 151.6],
              [159.66, 180.53, 161.6, 164.5, 169.9, 173.4, 179.2],
              [189.4, 220.23, 193.6, 196.3, 198.8, 207.4, 210.3, 218.6],
            ],
          } satisfies ChorusEffect,
          cover: musicGoodLife,
          color: '#9bc9e8',
          aura: '#5269af',
          driftSeconds: 9,
          duration: 225,
        },
      ],
    },
    screen: {
      title: 'Film dan serial favorit',
      items: ['Breaking Bad', 'Better Call Saul', 'Now You See Me'],
    },
    anime: {
      title: 'Top 3 Anime',
      items: ['AOT', 'Vinland Saga', 'Bleach'],
    },
  },
  skills: {
    section: {
      number: '04',
      label: 'SKILLS & TOOLS',
      title: 'Tech Stack',
      description:
        'Bahasa pemrograman, framework, database, dan tools yang saya gunakan dalam proyek.',
    },
    groups: [
      {
        title: 'Frontend Development',
        description: 'Teknologi untuk membangun antarmuka web.',
        items: [
          { name: 'HTML', icon: CodeXml },
          { name: 'CSS', icon: PanelsTopLeft },
          { name: 'Bootstrap 5', icon: PanelsTopLeft },
          { name: 'React', icon: Code2 },
          { name: 'Tailwind CSS', icon: Wind },
        ],
      },
      {
        title: 'Backend Development',
        description: 'Framework dan layanan untuk membangun sisi server.',
        items: [
          { name: 'Laravel', icon: Code2 },
          { name: 'Express.js', icon: Server },
          { name: 'Supabase', icon: HardDrive },
        ],
      },
      {
        title: 'Mobile Development',
        description: 'Teknologi untuk mengembangkan aplikasi mobile.',
        items: [
          { name: 'Flutter', icon: Code2 },
        ],
      },
      {
        title: 'Programming Languages',
        description: 'Bahasa yang digunakan untuk mengembangkan aplikasi.',
        items: [
          { name: 'JavaScript', icon: Braces },
          { name: 'TypeScript', icon: FileCode2 },
          { name: 'PHP', icon: Code2 },
          { name: 'Python', icon: Code2 },
        ],
      },
      {
        title: 'Database',
        description: 'Teknologi untuk menyimpan dan mengelola data.',
        items: [
          { name: 'MySQL', icon: Database },
        ],
      },
      {
        title: 'Tools & Design',
        description: 'Aplikasi untuk menulis kode, mengelola database, dan merancang UI.',
        items: [
          { name: 'Git', icon: GitBranch },
          { name: 'GitHub', icon: Github },
          { name: 'VS Code', icon: Code2 },
          { name: 'Navicat', icon: HardDrive },
          { name: 'phpMyAdmin', icon: HardDrive },
          { name: 'Figma', icon: PanelsTopLeft },
          { name: 'Canva', icon: PanelsTopLeft },
        ],
      },
      {
        title: 'Platforms & Deployment',
        description: 'Platform untuk menjalankan, mengembangkan, dan menerbitkan proyek.',
        items: [
          { name: 'Vite', icon: Zap },
          { name: 'Laragon', icon: Server },
          { name: 'Vercel', icon: Zap },
        ],
      },
      {
        title: 'AI Tools',
        description: 'Asisten AI untuk membantu proses belajar dan pengembangan.',
        items: [
          { name: 'ChatGPT', icon: Code2 },
          { name: 'Claude', icon: Code2 },
          { name: 'Gemini', icon: Code2 },
          { name: 'GitHub Copilot', icon: Github },
        ],
      },
    ],
  },
  projects: {
    section: { number: '05', label: 'PORTOFOLIO', title: 'Proyek Pilihan' },
    items: [
      {
        id: 'the-last-night',
        number: '01',
        title: 'The Last Night',
        category: 'Project Tim · Pengembangan Game',
        year: 'Desember 2026',
        tagline: 'Menelusuri misteri di balik pintu sebuah mansion',
        description:
          'Game horor 3D di browser. Pemain menjelajahi rumah tua, mencari petunjuk, dan menggunakan kamera untuk menghadapi hantu.',
        role: 'Saya mengembangkan mekanik permainan bersama tim, termasuk interaksi pemain dengan lingkungan, penggunaan kamera, dan alur akhir cerita.',
        image: '/the-last-night-liart.webp',
        imageAlt: 'Menu utama The Last Night dengan latar rumah tua berkabut di malam hari',
        imageWidth: 1440,
        imageHeight: 900,
        url: 'https://donnstarless.itch.io/the-last-night',
        repository: 'https://github.com/DonnDwi02/The-Last-Night.git',
        technologies: ['Three.js', 'TypeScript', 'Vite'],
      },
      {
        id: 'aan-wedding-invitation',
        number: '02',
        title: 'Undangan Pernikahan Anif & Anindita',
        category: 'Undangan Digital · Pengembangan Web',
        year: 'Desember 2026',
        tagline: 'Undangan bernuansa Jawa dengan ornamen bunga dan aksen emas',
        description:
          'Tamu dapat melihat jadwal dan lokasi acara, membaca kisah pasangan, serta menjelajahi galeri foto dengan iringan musik.',
        role: 'Saya merancang tampilan undangan untuk ponsel dan desktop serta membuat galeri dan pemutar musik. Saya juga membuat demo konfirmasi kehadiran dan buku ucapan yang menyimpan data di browser tamu.',
        image: '/aan-wedding-invitation.webp',
        imageAlt: 'Sampul undangan Anif dan Anindita dengan bingkai emas dan bunga merah',
        imageWidth: 1440,
        imageHeight: 900,
        url: 'https://aan-wedding-invitation.vercel.app/',
        repository: 'https://github.com/donyristanto/Undangan-Pernikahan-Test.git',
        technologies: ['TypeScript', 'Vite', 'CSS'],
      },
      {
        id: 'jastip-bydsi',
        number: '03',
        title: 'Jastip byDSI',
        category: 'Project Unggulan · Pengembangan Web',
        year: 'Mei 2026',
        tagline: 'Luxury Sourcing Concierge',
        description:
          'Website untuk bisnis jasa titip yang masih berada di tahap pengembangan awal. Situs ini belum digunakan dan direncanakan mulai dipakai setelah pengembangan selesai.',
        role: 'Saya mengembangkan website dan panel admin secara mandiri. Panel admin mencakup katalog produk, pesanan, pre-order, dan tracking. Saya juga menjadi salah satu admin yang mengoperasikannya.',
        image: '/jastip-bydsi-hero.webp',
        imageAlt: 'Layar pemuatan Jastip byDSI dengan logo dan indikator progres 97%',
        imageWidth: 1440,
        imageHeight: 900,
        url: 'https://jastip-by-dsi.vercel.app/',
        repository: 'https://github.com/DonnProject/jastip-byDSI.git',
        technologies: ['React', 'Express', 'Supabase', 'Tailwind CSS'],
      },
      {
        id: 'donn14-portfolio',
        number: '04',
        title: 'Portofolio Donn14',
        category: 'Project Pribadi · Portofolio Web',
        year: 'Desember 2026',
        tagline: 'Profil, pembelajaran, dan karya',
        description:
          'Situs portofolio pribadi untuk memperkenalkan profil, perjalanan belajar, keterampilan, dan project yang sedang dikembangkan.',
        role: 'Peran saya: merancang dan mengembangkan situs portofolio ini.',
        image: '/donn14-portfolio-preview.webp',
        imageAlt: 'Layar pemuatan portofolio Donn14 dengan indikator progres',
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
