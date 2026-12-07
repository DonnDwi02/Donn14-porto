import { Braces, Code2, CodeXml, Database, FileCode2, GitBranch, Github, Instagram, Mail, Music2, PanelsTopLeft, Wind, Zap } from 'lucide-react'

export const portfolio = {
  name: 'Donn14',
  profile: { headline: 'Siswa RPL 1 yang sedang belajar web development.', intro: 'Saat ini saya menjalani PKL di ARRE TECH (RRTC).', school: 'RPL 1 · SMKS PGRI Wlingi', image: '/donn14-profile.jpg' },
  about: [
    { title: 'Minat Saat Ini', text: 'Saya sedang mempelajari PHP dan database, serta tertarik pada pemecahan masalah (problem solving) dalam pengembangan web.' },
    { title: 'Tentang Portofolio Ini', text: 'Portofolio ini mencatat hal yang sedang saya pelajari dan karya yang saya buat.' },
  ],
  journey: [{ period: 'Saat ini', title: 'RPL 1 · SMKS PGRI Wlingi', description: 'Saya sedang menjalani PKL di ARRE TECH (RRTC).' }],
  skills: [
    { title: 'Frontend', description: 'Teknologi untuk membangun antarmuka web.', items: [{ name: 'HTML', icon: CodeXml }, { name: 'CSS', icon: PanelsTopLeft }, { name: 'JavaScript', icon: Braces }, { name: 'TypeScript', icon: FileCode2 }, { name: 'React', icon: Code2 }, { name: 'Vite', icon: Zap }, { name: 'Tailwind CSS', icon: Wind }] },
    { title: 'Peralatan & Alur Kerja', description: 'Perangkat untuk mengelola kode dan berkolaborasi.', items: [{ name: 'Git', icon: GitBranch }, { name: 'GitHub', icon: Github }] },
    { title: 'Backend & Data', description: 'Bidang yang sedang saya pelajari.', items: [{ name: 'PHP', icon: Code2 }, { name: 'Database', icon: Database }] },
  ],
  projects: [{ id: 'jastip-bydsi', title: 'Jastip byDSI', category: 'Proyek Unggulan · Pengembangan Web', tagline: 'Luxury Sourcing Concierge', description: 'Situs Jastip byDSI menampilkan layanan personal shopper dan katalog produk, disertai informasi pre-order serta akses pelacakan pesanan.', role: 'Peran saya: pengembang dan admin yang mengoperasikan situs.', image: '/jastip-bydsi-hero.jpg', imageAlt: 'Produk Stanley Quencher warna merah muda yang ditampilkan Jastip byDSI', url: 'https://jastip-by-dsi.vercel.app/', technologies: ['Web', 'React'] }],
  contacts: [
    { label: 'GitHub', value: 'Donn.144p', href: 'https://github.com/donyristanto', icon: Github, external: true },
    { label: 'Repository portofolio', value: 'Kode sumber Donn14', href: 'https://github.com/donyristanto04-hash/Myportogw-Donn', icon: Code2, external: true },
    { label: 'Email', value: 'donyristanto14@gmail.com', href: 'mailto:donyristanto14@gmail.com', icon: Mail, external: false },
    { label: 'TikTok', value: '@donyristanto14', href: 'https://www.tiktok.com/@donyristanto14', icon: Music2, external: true },
    { label: 'Instagram', value: '@Donn.144p', href: 'https://www.instagram.com/Donn.144p/', icon: Instagram, external: true },
  ],
  navigation: [{ label: 'Beranda', href: '#home' }, { label: 'Tentang', href: '#about' }, { label: 'Perjalanan', href: '#journey' }, { label: 'Teknologi', href: '#skills' }, { label: 'Proyek', href: '#projects' }, { label: 'Kontak', href: '#contact' }],
}
