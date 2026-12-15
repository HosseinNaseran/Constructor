import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

export default function Section({ title, children, defaultOpen = true }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const { t } = useLanguage();

  return (
    <div className="shadow-lg md:shadow-2xl m-2 md:m-10 p-5 md:p-14 rounded-2xl w-full max-w-5xl bg-card text-text-main border border-border-main transition-colors">
      <div className="flex justify-between items-center">
        <h2 className="text-lg md:text-xl font-semibold text-text-main">
          {title}
        </h2>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? t("collapse") : t("expand")}
          aria-expanded={isOpen}
          className="text-text-muted hover:text-text-main cursor-pointer transition-transform duration-500 ease-in-out p-2 rounded-lg"
          style={{ transform: isOpen ? "rotate(0deg)" : "rotate(180deg)" }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 md:h-6 md:w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 15l7-7 7 7"
            />
          </svg>
        </button>
      </div>

      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-[2000px] opacity-100 mt-6 md:mt-10" : "max-h-0 opacity-0 mt-0"
        }`}
      >
        {children}
      </div>
    </div>
  );
}