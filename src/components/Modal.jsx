import { useEffect } from "react";
import { FiX } from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext";

export default function Modal({ isOpen, onClose, title, children }) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;

    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = prevOverflow || "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="absolute inset-0 bg-black/35 dark:bg-black/60 backdrop-blur-md"
        onClick={onClose}
      />

      <div className="liquid-glass-modal">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -left-16 h-44 w-44 rounded-full bg-sky-300/25 dark:bg-sky-400/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-16 h-48 w-48 rounded-full bg-amber-200/25 dark:bg-indigo-400/10 blur-3xl"
        />

        <div className="relative flex justify-between mb-4 items-center gap-4">
          <h2 className="text-lg font-semibold text-text-main">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("close", "Close")}
            className="p-1.5 rounded-full bg-white/50 dark:bg-white/10 text-text-muted hover:text-text-main hover:bg-white/80 dark:hover:bg-white/20 border border-white/60 dark:border-white/15 transition-colors cursor-pointer"
          >
            <FiX size={20} />
          </button>
        </div>

        <div className="relative text-text-main">{children}</div>
      </div>
    </div>
  );
}