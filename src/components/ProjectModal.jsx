// oxlint-disable-next-line no-unused-vars
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowUpRight, FolderGit2, CheckCircle2 } from "lucide-react";

export default function ProjectModal({ project, onClose, isDark }) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project]);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  const hasDemoUrl = Boolean(project?.demoUrl && project.demoUrl !== "#");
  const hasRepoUrl = Boolean(project?.repoUrl && project.repoUrl !== "#");

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className={`${
            isDark ? "dark" : ""
          } fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4`}
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF7F2] dark:bg-stone-900 border-t sm:border border-stone-200 dark:border-stone-800 rounded-t-3xl sm:rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl text-stone-800 dark:text-stone-200 max-h-[90vh] flex flex-col transition-colors duration-300"
          >
            {/* Gambar Pratinjau Proyek */}
            <div className="relative h-44 sm:h-60 bg-stone-200/70 dark:bg-stone-800 border-b border-stone-200 dark:border-stone-800 shrink-0 flex items-center justify-center">
              {!imgFailed && project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-xs font-bold uppercase tracking-widest text-stone-400 dark:text-stone-500">
                  Pratinjau Tidak Tersedia
                </span>
              )}

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup Detail Proyek"
                className="absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-stone-800 hover:bg-[#C25934] text-[#FAF7F2] flex items-center justify-center transition-colors cursor-pointer shadow-md"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="absolute bottom-3.5 left-5 sm:left-6 bg-stone-800 dark:bg-[#C25934] text-[#FAF7F2] text-[11px] sm:text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full">
                {project.category}
              </span>
            </div>

            {/* Konten Detail */}
            <div className="p-5 sm:p-8 space-y-5 sm:space-y-6 overflow-y-auto flex-1">
              <div>
                <h3
                  id="project-modal-title"
                  className="text-xl sm:text-2xl font-black tracking-tight text-stone-800 dark:text-stone-100 mb-2"
                >
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Fitur Utama */}
              {Array.isArray(project.highlights) &&
                project.highlights.length > 0 && (
                  <div>
                    <h4 className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-stone-400 dark:text-stone-500 mb-2.5">
                      Fitur &amp; Implementasi Utama
                    </h4>
                    <ul className="space-y-2">
                      {project.highlights.map((point, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-700 dark:text-stone-300"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#C25934] dark:text-amber-500 shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

              {/* Tech Stack */}
              {Array.isArray(project.tech) && project.tech.length > 0 && (
                <div>
                  <h4 className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-stone-400 dark:text-stone-500 mb-2">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] sm:text-xs font-semibold bg-[#FFFDF9] dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 px-3 py-1 rounded-full"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Tombol Aksi */}
              {(hasDemoUrl || hasRepoUrl) && (
                <div className="pt-4 border-t border-stone-200 dark:border-stone-800 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
                  {hasDemoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-[#C25934] hover:bg-[#A84A29] text-[#FAF7F2] text-xs sm:text-sm font-bold py-3.5 px-5 rounded-full transition-colors"
                    >
                      <span>Kunjungi Live Demo</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                  {hasRepoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-[#FFFDF9] dark:bg-stone-800 hover:bg-stone-200/70 dark:hover:bg-stone-700 border border-stone-200 dark:border-stone-700 text-stone-800 dark:text-stone-200 text-xs sm:text-sm font-bold py-3.5 px-5 rounded-full transition-colors"
                    >
                      <FolderGit2 className="w-4 h-4" />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
