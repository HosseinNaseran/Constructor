import { useLanguage } from "../context/LanguageContext";

export default function ErrorState({ message, onRetry, className = "py-10" }) {
  const { t } = useLanguage();
  return (
    <div role="alert" className={`w-full text-center ${className}`}>
      <p className="text-red-500 mb-3">{message ?? t("loadError")}</p>
      {onRetry && (
        <button onClick={onRetry} className="text-brand font-semibold hover:underline cursor-pointer">
          {t("retry")}
        </button>
      )}
    </div>
  );
}