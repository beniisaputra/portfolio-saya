export const profileData = {
  name: "Beni Saputra",
  role: "Full-Stack Web & Mobile Developer",
  tagline:
    "Membangun aplikasi web modern, sistem kasir (POS), dan toko online yang cepat, responsif, dan siap pakai untuk bisnis.",
  location: "Cibeureum, Kota Tasikmalaya, Jawa Barat",
  email: "beniisaputra7@gmail.com.com",
  github: "https://github.com/beniisaputra",
  whatsapp: "6285318810005",
  avatar: "/assets/profil.jpg",
  cvUrl: "/assets/CV-Beni-Saputra.pdf",
  about:
    "Saya adalah pengembang aplikasi web dan mobile yang fokus membangun solusi digital praktis untuk UMKM dan bisnis—mulai dari katalog produk interaktif, sistem manajemen pesanan, hingga aplikasi Point of Sale (POS) lintas platform.",

  socials: [
    {
      name: "GitHub",
      url: "https://github.com/username-kamu",
      handle: "@username-kamu",
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com/in/username-kamu",
      handle: "Beni Saputra",
    },
    {
      name: "Instagram",
      url: "https://instagram.com/username-kamu",
      handle: "@username-kamu",
    },
    { name: "Upwork", url: "https://www.upwork.com", handle: "Hire on Upwork" },
  ],
};

export const skills = [
  {
    category: "Frontend Web",
    items: ["React.js", "Vite", "Tailwind CSS", "Bootstrap 5", "Motion"],
  },
  {
    category: "Backend & Database",
    items: ["Node.js", "Express.js", "EJS", "MySQL", "REST API"],
  },
  {
    category: "Mobile & Tools",
    items: ["Flutter", "Android Studio", "Git & GitHub", "Vercel", "VS Code"],
  },
];

export const projects = [
  {
    id: 1,
    title: "Katalog Produk & Order WhatsApp",
    category: "Frontend Web",
    image: "/assets/1.png",
    description:
      "Aplikasi katalog menu interaktif dengan filter kategori, pencarian real-time, modal kustomisasi varian, keranjang localStorage tervalidasi, dan checkout otomatis ke WhatsApp.",
    highlights: [
      "Filter kategori & pengurutan harga dengan animasi Motion layoutId",
      "Validasi integritas harga keranjang localStorage anti-manipulasi",
      "Floating Cart Bar responsif khusus tampilan layar mobile",
      "Format pesan pesanan otomatis terintegrasi ke WhatsApp",
    ],
    tech: ["React", "Tailwind CSS", "Motion", "Vercel"],
    demoUrl: "https://katalog-produk-react-wheat.vercel.app/",
    repoUrl: "https://github.com/beniisaputra/katalog-produk-react",
  },
  {
    id: 2,
    title: "Sistem Kasir & POS Mobile",
    category: "Mobile App",
    image: "/assets/2.png",
    description:
      "Aplikasi Point of Sale (POS) lintas platform untuk pencatatan transaksi harian, monitoring stok barang, laporan penutupan kasir, dan cetak struk thermal.",
    highlights: [
      "Analitik penjualan harian & pemantauan stok otomatis",
      "Pratinjau struk thermal sebelum dicetak",
      "Manajemen hak akses karyawan & keamanan kasir",
    ],
    tech: ["Flutter", "Dart", "Android Studio"],
    demoUrl: "#",
    repoUrl: "https://github.com/username-kamu",
  },
  {
    id: 3,
    title: "Platform Undangan Digital & Cetak",
    category: "Full-Stack Web",
    image: "/assets/4.png",
    description:
      "Website pemesanan undangan pernikahan digital dan cetak lengkap dengan galeri katalog, manajemen pesanan admin, dan unggah aset langsung.",
    highlights: [
      "Dashboard admin CRUD katalog dengan upload gambar lokal (Multer)",
      "Database relasional MySQL untuk manajemen pesanan & klien",
      "Tampilan responsif untuk undangan digital maupun cetak",
    ],
    tech: ["Node.js", "Express", "EJS", "MySQL"],
    demoUrl: "#",
    repoUrl: "https://github.com/username-kamu",
  },
];
