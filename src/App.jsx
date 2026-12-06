/* eslint-disable no-unused-vars */
// oxlint-disable no-unused-vars
import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import {
  ArrowUpRight,
  Download,
  FolderGit2,
  Mail,
  MapPin,
  Send,
  Menu,
  X,
  Sun,
  Moon,
  Copy,
  Check,
  Layers,
  Smartphone,
  Cpu,
} from "lucide-react";
import { profileData, skills, projects } from "./data/portfolioData";
import ProjectModal from "./components/ProjectModal";

const ROLES = [
  profileData.role,
  "React & Node.js Developer",
  "Flutter Mobile Developer",
];

const NAV_LINKS = [
  { label: "Work", href: "#proyek" },
  { label: "About", href: "#tentang" },
  { label: "Expertise", href: "#keahlian" },
  { label: "Contact", href: "#kontak" },
];

const CATEGORIES = ["Semua", "Frontend Web", "Full-Stack Web", "Mobile App"];

const HIGHLIGHTS = [
  { icon: Layers, label: "Full-Stack Web", value: "React & Node.js" },
  { icon: Smartphone, label: "Cross-Platform", value: "Flutter POS" },
  { icon: Cpu, label: "Arsitektur", value: "Clean & Scalable" },
];

export default function App() {
  const [selectedFilter, setSelectedFilter] = useState("Semua");
  const [selectedProject, setSelectedProject] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  // State Mode Gelap / Terang
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem("portfolio_theme") === "dark";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("portfolio_theme", isDark ? "dark" : "light");
    } catch {
      // Abaikan jika penyimpanan lokal dibatasi browser
    }
  }, [isDark]);

  // State formulir kontak
  const [senderName, setSenderName] = useState("");
  const [senderMessage, setSenderMessage] = useState("");
  const [formError, setFormError] = useState("");

  // Scroll Progress Bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const cleanNomorWA = String(
    import.meta.env.VITE_WA_ADMIN || profileData.whatsapp || "",
  ).replace(/\D/g, "");

  const filteredProjects =
    selectedFilter === "Semua"
      ? projects
      : projects.filter((item) => item.category === selectedFilter);

  const sanitizeText = (text) =>
    String(text || "")
      .replace(/[*_~`]/g, "")
      .replace(/\s+/g, " ")
      .trim();

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleSendContactWA = (e) => {
    e.preventDefault();
    const cleanName = sanitizeText(senderName);
    const cleanMsg = sanitizeText(senderMessage);

    if (cleanName.length < 2) {
      setFormError("Masukkan nama kamu minimal 2 huruf.");
      return;
    }
    if (cleanMsg.length < 5) {
      setFormError("Tuliskan pesan atau detail kebutuhan proyekmu.");
      return;
    }
    if (!cleanNomorWA) {
      setFormError("Nomor WhatsApp belum dikonfigurasi.");
      return;
    }

    setFormError("");
    const textWA = `Halo ${profileData.name}, saya *${cleanName}*.\n\n${cleanMsg}`;
    window.open(
      `https://wa.me/${cleanNomorWA}?text=${encodeURIComponent(textWA)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="min-h-screen bg-[#FAF7F2] dark:bg-[#191716] text-stone-800 dark:text-stone-200 selection:bg-[#C25934] selection:text-[#FAF7F2] overflow-x-hidden transition-colors duration-300">
        {/* GARIS INDIKATOR SCROLL DI PUNCAK LAYAR */}
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 z-50 h-0.75 bg-[#C25934] dark:bg-amber-500 origin-left"
        />

        {/* FLOATING PILL NAVBAR MODERN */}
        <header className="sticky top-3 z-30 px-4 sm:px-6 pt-2">
          <div className="max-w-5xl mx-auto bg-[#FFFDF9]/85 dark:bg-stone-900/85 backdrop-blur-md border border-stone-200/90 dark:border-stone-800 rounded-full px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between shadow-sm transition-colors duration-300">
            <a
              href="#"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-sm sm:text-base font-black tracking-tighter uppercase text-stone-800 dark:text-stone-100 flex items-center gap-1.5"
            >
              <span>{profileData.name.split(" ")[0]}</span>
              <span className="w-2 h-2 rounded-full bg-[#C25934] dark:bg-amber-500 inline-block" />
              <span className="text-stone-400 dark:text-stone-500 font-bold text-xs tracking-normal lowercase">
                dev
              </span>
            </a>

            {/* Navigasi Tablet & Desktop */}
            <nav
              aria-label="Navigasi Utama"
              className="hidden md:flex items-center gap-7 text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-[#C25934] dark:hover:text-amber-400 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Aksi Kanan: Toggle Tema + Let's Talk + Hamburger */}
            <div className="flex items-center gap-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsDark((prev) => !prev)}
                aria-label={
                  isDark ? "Aktifkan Mode Terang" : "Aktifkan Mode Gelap"
                }
                title={isDark ? "Mode Terang" : "Mode Gelap"}
                className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full border border-stone-200 dark:border-stone-700 bg-[#FAF7F2] dark:bg-stone-800 text-stone-700 dark:text-amber-400 hover:bg-stone-200/70 dark:hover:bg-stone-700 transition-colors cursor-pointer"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isDark ? (
                    <motion.span
                      key="sun"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <Sun className="w-4 h-4" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="moon"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <Moon className="w-4 h-4" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              <a
                href="#kontak"
                onClick={() => setIsMobileMenuOpen(false)}
                className="inline-flex items-center gap-1.5 bg-stone-800 dark:bg-[#C25934] hover:bg-[#C25934] dark:hover:bg-[#A84A29] text-[#FAF7F2] text-xs font-bold px-3.5 sm:px-4 py-2 rounded-full transition-colors"
              >
                <span>Let's Talk</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                aria-label="Toggle Menu Navigasi"
                aria-expanded={isMobileMenuOpen}
                className="md:hidden w-8 h-8 flex items-center justify-center rounded-full border border-stone-200 dark:border-stone-700 bg-[#FAF7F2] dark:bg-stone-800 text-stone-800 dark:text-stone-200 hover:bg-stone-200/70 dark:hover:bg-stone-700 transition-colors cursor-pointer"
              >
                {isMobileMenuOpen ? (
                  <X className="w-4 h-4" />
                ) : (
                  <Menu className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Dropdown Menu Mobile */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.nav
                aria-label="Navigasi Mobile"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="md:hidden max-w-5xl mx-auto mt-2 bg-[#FFFDF9] dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-2 shadow-lg"
              >
                <div className="flex flex-col space-y-1">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-[#C25934] dark:hover:text-amber-400 transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        <main>
          {/* HERO SECTION DENGAN LATAR DOT-MATRIX */}
          <section className="relative bg-dot-pattern">
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-[#FAF7F2] dark:from-[#191716] to-transparent" />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 relative z-10">
              <div className="flex flex-col-reverse md:flex-row md:items-center lg:items-end justify-between gap-8 lg:gap-10">
                <div className="flex-1">
                  {/* Badge Status Aktif */}
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="inline-flex items-center gap-2 bg-[#FFFDF9] dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-bold text-stone-600 dark:text-stone-300 mb-5 sm:mb-6 shadow-2xs"
                  >
                    <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping" />
                    <span>Available for Freelance & Projects</span>
                  </motion.div>

                  {/* Display Headline */}
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-4xl sm:text-6xl lg:text-8xl font-black tracking-tighter text-stone-800 dark:text-stone-100 leading-[0.98] mb-4 sm:mb-6"
                  >
                    {profileData.name.split(" ")[0]}{" "}
                    <span className="text-stone-400 dark:text-stone-500">
                      {profileData.name.split(" ").slice(1).join(" ")}
                    </span>
                    <span className="text-[#C25934] dark:text-amber-500">
                      .
                    </span>
                  </motion.h1>

                  {/* Animated Role Switcher */}
                  <div className="h-7 sm:h-8 mb-4 sm:mb-5 flex items-center overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={ROLES[roleIndex]}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -14 }}
                        transition={{ duration: 0.3 }}
                        className="text-sm sm:text-lg lg:text-xl font-extrabold uppercase tracking-wide text-[#C25934] dark:text-amber-400"
                      >
                        — {ROLES[roleIndex]}
                      </motion.p>
                    </AnimatePresence>
                  </div>

                  <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-xs sm:text-sm lg:text-base text-stone-600 dark:text-stone-400 max-w-xl leading-relaxed mb-7 sm:mb-8"
                  >
                    {profileData.tagline}
                  </motion.p>

                  {/* Tombol Aksi */}
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3"
                  >
                    <a
                      href="#proyek"
                      className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 bg-[#C25934] hover:bg-[#A84A29] text-[#FAF7F2] text-xs sm:text-sm font-bold px-6 py-3.5 rounded-full transition-colors shadow-xs"
                    >
                      <span>Selected Works</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <a
                      href={profileData.cvUrl}
                      download
                      className="inline-flex items-center justify-center gap-2 bg-[#FFFDF9] dark:bg-stone-900 hover:bg-stone-200/70 dark:hover:bg-stone-800 border border-stone-200 dark:border-stone-800 text-stone-800 dark:text-stone-200 text-xs sm:text-sm font-bold px-4 sm:px-6 py-3.5 rounded-full transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download CV</span>
                    </a>
                    <a
                      href={profileData.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-[#FFFDF9] dark:bg-stone-900 hover:bg-stone-200/70 dark:hover:bg-stone-800 border border-stone-200 dark:border-stone-800 text-stone-800 dark:text-stone-200 text-xs sm:text-sm font-bold px-4 sm:px-5 py-3.5 rounded-full transition-colors"
                    >
                      <FolderGit2 className="w-4 h-4" />
                      <span>GitHub</span>
                    </a>
                  </motion.div>
                </div>

                {/* Kartu Foto Profil Besar dengan Fallback Inisial Bersih */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="shrink-0 self-center md:self-center lg:self-end"
                >
                  <div className="w-44 h-52 sm:w-56 sm:h-64 lg:w-72 lg:h-80 rounded-3xl overflow-hidden border border-stone-200 dark:border-stone-800 bg-[#FFFDF9] dark:bg-stone-900 p-2 sm:p-2.5 shadow-md">
                    <div className="w-full h-full rounded-2xl overflow-hidden bg-stone-200/70 dark:bg-stone-800 flex items-center justify-center relative">
                      {!avatarError && profileData.avatar ? (
                        <img
                          src={profileData.avatar}
                          alt={profileData.name}
                          onError={() => setAvatarError(true)}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <span className="text-3xl sm:text-5xl font-black text-stone-400 dark:text-stone-600 select-none">
                          BS
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* SELECTED WORKS / PORTOFOLIO PROYEK */}
          <section
            id="proyek"
            className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 border-t border-stone-200 dark:border-stone-800 scroll-mt-20"
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-12">
              <div>
                <p className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#C25934] dark:text-amber-400 mb-1.5 sm:mb-2">
                  ( 01 ) Selected Works
                </p>
                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-stone-800 dark:text-stone-100">
                  Featured Projects
                </h2>
              </div>

              {/* Filter Pill */}
              <div
                role="tablist"
                aria-label="Filter Kategori Proyek"
                className="flex items-center gap-1.5 bg-[#FFFDF9] dark:bg-stone-900 p-1.5 rounded-full border border-stone-200 dark:border-stone-800 overflow-x-auto max-w-full"
              >
                {CATEGORIES.map((cat) => {
                  const isActive = selectedFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedFilter(cat)}
                      className={`relative px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                        isActive
                          ? "text-[#FAF7F2]"
                          : "text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100"
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="nero-filter-pill"
                          transition={{
                            type: "spring",
                            stiffness: 450,
                            damping: 32,
                          }}
                          className="absolute inset-0 bg-stone-800 dark:bg-[#C25934] rounded-full"
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Grid Kartu Proyek dengan Browser Window Header */}
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, index) => (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => setSelectedProject(project)}
                    className="bg-[#FFFDF9] dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col justify-between group cursor-pointer hover:border-[#C25934]/60 dark:hover:border-amber-500/60 transition-all hover:shadow-md"
                  >
                    <div>
                      {/* Bingkai Top Browser Minimalis */}
                      <div className="px-4 py-2.5 bg-stone-100/80 dark:bg-stone-950/60 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-stone-300 dark:bg-stone-700" />
                          <span className="w-2.5 h-2.5 rounded-full bg-stone-300 dark:bg-stone-700" />
                          <span className="w-2.5 h-2.5 rounded-full bg-stone-300 dark:bg-stone-700" />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                          {project.category}
                        </span>
                      </div>

                      {/* Area Pratinjau Gambar */}
                      <div className="relative h-48 sm:h-56 lg:h-60 bg-stone-200/60 dark:bg-stone-800 overflow-hidden border-b border-stone-200 dark:border-stone-800 flex items-center justify-center">
                        <img
                          src={project.image}
                          alt={project.title}
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute bottom-3.5 right-3.5 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-stone-800/90 dark:bg-stone-900/90 group-hover:bg-[#C25934] dark:group-hover:bg-[#C25934] text-[#FAF7F2] flex items-center justify-center transition-colors shadow-sm">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>

                      <div className="p-5 sm:p-7">
                        <div className="flex items-baseline gap-2.5 sm:gap-3 mb-2">
                          <span className="text-xs font-black text-[#C25934] dark:text-amber-400 shrink-0">
                            0{index + 1} /
                          </span>
                          <h3 className="text-lg sm:text-xl lg:text-2xl font-black tracking-tight text-stone-800 dark:text-stone-100 group-hover:text-[#C25934] dark:group-hover:text-amber-400 transition-colors">
                            {project.title}
                          </h3>
                        </div>
                        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed line-clamp-2">
                          {project.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 sm:px-7 pb-5 sm:pb-6 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="text-[10px] sm:text-[11px] font-bold bg-[#FAF7F2] dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 px-2.5 py-1 rounded-full"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {project.demoUrl !== "#" && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-xs font-extrabold underline underline-offset-4 text-stone-800 dark:text-stone-200 hover:text-[#C25934] dark:hover:text-amber-400 py-1"
                        >
                          Live Site ↗
                        </a>
                      )}
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          </section>

          {/* BENTO GRID: ABOUT, HIGHLIGHTS & EXPERTISE */}
          <section
            id="tentang"
            className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-t border-stone-200 dark:border-stone-800 scroll-mt-20"
          >
            {/* Baris 3 Kartu Highlight Keunggulan */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 sm:mb-8">
              {HIGHLIGHTS.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: idx * 0.08 }}
                    className="bg-[#FFFDF9] dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-4 sm:p-5 flex items-center gap-3.5"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#C25934]/10 dark:bg-amber-500/10 text-[#C25934] dark:text-amber-400 flex items-center justify-center shrink-0">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-stone-400 dark:text-stone-500">
                        {item.label}
                      </p>
                      <p className="text-sm font-black text-stone-800 dark:text-stone-100">
                        {item.value}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
              {/* Kartu About */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className="lg:col-span-5 bg-[#FFFDF9] dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-colors duration-300 shadow-2xs"
              >
                <div>
                  <p className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#C25934] dark:text-amber-400 mb-2.5 sm:mb-3">
                    ( 02 ) About Me
                  </p>
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-black tracking-tight text-stone-800 dark:text-stone-100 mb-3 sm:mb-4">
                    Membangun Produk Digital yang Fungsional & Rapi.
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed mb-6">
                    {profileData.about}
                  </p>
                </div>

                <div className="pt-4 sm:pt-5 border-t border-stone-200 dark:border-stone-800 flex items-center gap-2 text-xs font-bold text-stone-700 dark:text-stone-300">
                  <MapPin className="w-4 h-4 text-[#C25934] dark:text-amber-400 shrink-0" />
                  <span>{profileData.location}</span>
                </div>
              </motion.div>

              {/* Kartu Expertise List */}
              <div
                id="keahlian"
                role="region"
                aria-label="Keahlian Teknis"
                className="lg:col-span-7 space-y-3.5 sm:space-y-4 scroll-mt-24"
              >
                {skills.map((group, idx) => (
                  <motion.div
                    key={group.category}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    className="bg-[#FFFDF9] dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl sm:rounded-3xl p-5 sm:p-7 hover:border-[#C25934]/60 dark:hover:border-amber-500/60 transition-colors shadow-2xs"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3.5 sm:gap-4">
                      <div className="flex items-baseline gap-2.5 sm:gap-3">
                        <span className="text-xs font-black text-[#C25934] dark:text-amber-400">
                          0{idx + 1}
                        </span>
                        <h3 className="text-base sm:text-xl font-black text-stone-800 dark:text-stone-100">
                          {group.category}
                        </h3>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((skill) => (
                          <span
                            key={skill}
                            className="text-[11px] sm:text-xs font-semibold bg-[#FAF7F2] dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 px-2.5 sm:px-3 py-1 rounded-full"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </main>

        {/* FOOTER WARM ESPRESSO LENGKAP DENGAN SOSIAL MEDIA & QUICK LINKS */}
        <footer
          id="kontak"
          className="bg-[#231F1D] dark:bg-[#12100F] text-[#FAF7F2] mt-8 sm:mt-12 pt-14 sm:pt-20 pb-10 border-t border-stone-800 scroll-mt-16"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            {/* Baris Atas: CTA & Formulir WhatsApp */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 pb-12 sm:pb-16 border-b border-stone-800">
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-amber-400 mb-2.5 sm:mb-3">
                    ( 03 ) Start a Project
                  </p>
                  <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tighter leading-none mb-4 sm:mb-6 text-[#FAF7F2]">
                    Let's work together
                    <span className="text-amber-400">.</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-400 max-w-md leading-relaxed mb-6 sm:mb-8">
                    Punya ide website katalog produk, aplikasi kasir (POS), atau
                    sistem digital untuk bisnis Anda? Mari diskusikan sekarang.
                  </p>
                </div>

                {/* Email + Tombol Salin */}
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={`mailto:${profileData.email}`}
                      className="inline-flex items-center gap-2 bg-stone-900 border border-stone-800 hover:border-amber-500/50 text-stone-200 text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full transition-colors break-all"
                    >
                      <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>{profileData.email}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Salin alamat email"
                      className="inline-flex items-center gap-1.5 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-bold px-3.5 py-2.5 rounded-full transition-colors cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">Tersalin!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Salin</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Pill Sosial Media Cepat */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {profileData.socials?.map((soc) => (
                      <a
                        key={soc.name}
                        href={soc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-stone-900/80 hover:bg-[#C25934] border border-stone-800 hover:border-[#C25934] text-stone-300 hover:text-[#FAF7F2] text-xs font-bold px-3.5 py-2 rounded-full transition-colors"
                      >
                        <span>{soc.name}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Formulir Kontak WhatsApp */}
              <div className="lg:col-span-6">
                <form
                  onSubmit={handleSendContactWA}
                  className="bg-stone-900/90 border border-stone-800 rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-4"
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-stone-400 mb-1.5 sm:mb-2"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      maxLength={50}
                      value={senderName}
                      onChange={(e) => {
                        setSenderName(e.target.value);
                        if (formError) setFormError("");
                      }}
                      placeholder="Masukkan nama Anda..."
                      className="w-full px-4 py-3 bg-[#191716] border border-stone-800 rounded-xl sm:rounded-2xl text-sm text-[#FAF7F2] placeholder:text-stone-500 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                      <label
                        htmlFor="contact-message"
                        className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-stone-400"
                      >
                        Detail Pesan
                      </label>
                      <span className="text-[11px] text-stone-500">
                        {senderMessage.length}/300
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      rows="3"
                      maxLength={300}
                      value={senderMessage}
                      onChange={(e) => {
                        setSenderMessage(e.target.value);
                        if (formError) setFormError("");
                      }}
                      placeholder="Ceritakan singkat proyek yang ingin dibangun..."
                      className="w-full px-4 py-3 bg-[#191716] border border-stone-800 rounded-xl sm:rounded-2xl text-sm text-[#FAF7F2] placeholder:text-stone-500 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-rose-300 bg-rose-500/10 border border-rose-500/20 px-3.5 py-2.5 rounded-xl"
                    >
                      {formError}
                    </p>
                  )}

                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#C25934] hover:bg-[#A84A29] text-[#FAF7F2] font-bold text-xs sm:text-sm py-3.5 rounded-full transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Kirim Pesan via WhatsApp</span>
                  </motion.button>
                </form>
              </div>
            </div>

            {/* Baris Tengah: Direktori Tautan & Informasi Studio */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 py-10 border-b border-stone-800 text-xs">
              {/* Kolom 1: Brand Singkat */}
              <div className="col-span-2 sm:col-span-1 space-y-2.5">
                <p className="text-base font-black tracking-tighter uppercase text-[#FAF7F2]">
                  {profileData.name.split(" ")[0]}
                  <span className="text-amber-400">.</span>dev
                </p>
                <p className="text-stone-400 leading-relaxed">
                  Membangun website modern, aplikasi kasir, dan solusi digital
                  berkualitas untuk bisnis Anda.
                </p>
              </div>

              {/* Kolom 2: Navigasi */}
              <div className="space-y-2.5">
                <p className="font-bold uppercase tracking-widest text-stone-500">
                  Navigation
                </p>
                <ul className="space-y-2 text-stone-300 font-semibold">
                  <li>
                    <a
                      href="#proyek"
                      className="hover:text-amber-400 transition-colors"
                    >
                      Selected Works
                    </a>
                  </li>
                  <li>
                    <a
                      href="#tentang"
                      className="hover:text-amber-400 transition-colors"
                    >
                      About Me
                    </a>
                  </li>
                  <li>
                    <a
                      href="#keahlian"
                      className="hover:text-amber-400 transition-colors"
                    >
                      Tech Stack
                    </a>
                  </li>
                  <li>
                    <a
                      href={profileData.cvUrl}
                      download
                      className="hover:text-amber-400 transition-colors"
                    >
                      Download CV
                    </a>
                  </li>
                </ul>
              </div>

              {/* Kolom 3: Sosial Media */}
              <div className="space-y-2.5">
                <p className="font-bold uppercase tracking-widest text-stone-500">
                  Socials
                </p>
                <ul className="space-y-2 text-stone-300 font-semibold">
                  {profileData.socials?.map((soc) => (
                    <li key={soc.name}>
                      <a
                        href={soc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-amber-400 transition-colors"
                      >
                        <span>{soc.name}</span>
                        <ArrowUpRight className="w-3 h-3 text-stone-500" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Kolom 4: Lokasi & Status */}
              <div className="col-span-2 sm:col-span-1 space-y-2.5">
                <p className="font-bold uppercase tracking-widest text-stone-500">
                  Location & Status
                </p>
                <p className="text-stone-300 font-semibold">
                  Tasikmalaya, Indonesia (WIB / GMT+7)
                </p>
                <div className="inline-flex items-center gap-2 text-emerald-400 font-bold pt-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Open for Work</span>
                </div>
              </div>
            </div>

            {/* Baris Bawah: Copyright & Back to Top */}
            <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400 text-center sm:text-left">
              <p>
                © {new Date().getFullYear()} {profileData.name}. Built with
                React & Tailwind CSS.
              </p>
              <a
                href="#"
                className="font-bold uppercase tracking-wider hover:text-[#FAF7F2] transition-colors"
              >
                Back to Top ↑
              </a>
            </div>
          </div>
        </footer>

        {/* MODAL DETAIL PROYEK */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          isDark={isDark}
        />
      </div>
    </div>
  );
}
