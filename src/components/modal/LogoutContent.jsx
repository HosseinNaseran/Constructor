import ConfirmActions from "../ConfirmActions";
import { useLanguage } from "../../context/LanguageContext";

export default function LogoutContent({ onCancel, onConfirm, isLoading }) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col gap-5">
      <p>{t("areYouSure")}</p>
      <ConfirmActions
        onCancel={onCancel}
        onConfirm={onConfirm}
        isLoading={isLoading}
        loadingLabel={t("loggingOut")}
      />
    </div>
  );
}