import { MdLanguage } from "react-icons/md";
import { useLanguage } from "../context/LanguageContext";

export function LanguageToggle() {
  const { lang, toggleLang } = useLanguage();

  const handleToggle = () => {
    toggleLang();

    const root = document.getElementById("root");
    if (root) {
      root.classList.remove("lang-animate");
      void root.offsetWidth;
      root.classList.add("lang-animate");
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={lang === "en" ? "تغییر زبان به فارسی" : "Switch language to English"}
      title={lang === "en" ? "فارسی" : "English"}
      className="h-8 px-2.5 rounded-full bg-subtle/70 hover:bg-subtle text-text-main flex items-center gap-1.5 text-xs font-semibold cursor-pointer transition-all duration-200 active:scale-95"
    >
      <MdLanguage className="text-base text-text-muted" />
      <span>{lang === "en" ? "FA" : "EN"}</span>
    </button>
  );
}