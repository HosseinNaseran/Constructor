import { TbUnlink } from "react-icons/tb";
import { useLanguage } from "../../context/LanguageContext";

export default function ConnectedServicesContent() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col items-center gap-5 text-gray-500">
      <TbUnlink size={50} />
      <p>{t("noConnectedService")}</p>
    </div>
  );
}