import { useLanguage } from "../../context/LanguageContext";

export default function Payment() {
  const { t } = useLanguage();

  return (
    <div className="w-full flex flex-col items-center mt-10 bg-surface text-text-main">
      <h1 className="text-2xl font-bold mb-6">{t("paymentTitle")}</h1>
    </div>
  );
}