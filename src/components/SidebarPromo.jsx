import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

export default function SidebarPromo({ title, description, link, bgColor }) {
  const { t } = useLanguage();

  return (
    <div className={`p-10 rounded-xl text-white ${bgColor} shadow-md`}>
      <h4 className="font-bold text-lg">{title}</h4>
      <p className="text-sm opacity-90 mb-2">{description}</p>
      <Link to={link} className="text-xs font-semibold underline hover:no-underline">
        {t("shopNow")} →
      </Link>
    </div>
  );
}