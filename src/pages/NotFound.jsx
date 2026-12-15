import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="min-h-[80vh] w-full flex flex-col items-center justify-center px-4 mt-20 bg-surface text-text-main">
      <h1 className="text-[100px] md:text-[150px] font-extrabold text-brand leading-none select-none">
        404
      </h1>

      <h2 className="text-2xl md:text-3xl font-bold mt-4 mb-2">
        {t("pageNotFound")}
      </h2>

      <p className="text-text-muted text-center max-w-md mb-8">
        {t("notFoundDesc")}
      </p>

      <Link
        to="/"
        className="bg-brand hover:bg-brand-dark text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="w-5 h-5 rtl:rotate-180"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
          />
        </svg>
        {t("backToHome")}
      </Link>
    </div>
  );
}