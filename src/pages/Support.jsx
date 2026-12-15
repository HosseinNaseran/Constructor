import { useLanguage } from "../context/LanguageContext";

export default function Support() {
  const { t } = useLanguage();

  return (
    <div className="m-32 h-fit p-10 bg-card text-text-main shadow-lg rounded-2xl text-center">
      <h1 className="text-3xl font-bold mb-4">{t("customerService")}</h1>
      <p className="text-text-muted mb-8">{t("howCanWeHelp")}</p>
      <div className="flex flex-col gap-4 text-text-muted">
        <p dir="auto">
          📞 {t("phoneLabel")}: <span dir="ltr">+1 800 123 4567</span>
        </p>
        <p dir="auto">
          ✉️ {t("emailLabel")}: <span dir="ltr">support@constructor.com</span>
        </p>
        <p>
          📍 {t("addressLabel")}: {t("supportAddress")}
        </p>
      </div>
    </div>
  );
}