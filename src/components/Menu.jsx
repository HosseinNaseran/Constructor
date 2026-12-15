import { NavLink } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

function MenuItem({ item }) {
  const Icon = item.icon;
  const { t } = useLanguage();
  const label = item.labelKey ? t(item.labelKey) : item.label;

  return (
    <li className="w-full">
      <NavLink
        to={item.path}
        end={item.path === "/account"}
        className={({ isActive }) =>
          `flex flex-col lg:flex-row items-center lg:justify-start gap-2 lg:gap-4 p-3 md:p-4 cursor-pointer rounded-xl lg:rounded-none  transition-colors duration-200
          ${
            isActive
              ? "bg-blue-50 lg:bg-transparent text-blue-600 dark:text-blue-400"
              : "text-text-muted   hover:text-text-main"
          }`
        }
      >
        <Icon size={22} className="lg:w-5 lg:h-5 shrink-0" />
        <span className="text-xs lg:text-sm font-medium text-center">{label}</span>
      </NavLink>
    </li>
  );
}

export default function Menu({ items = [] }) {
  const { t } = useLanguage();

  return (
    <aside className="w-full lg:w-70 h-fit bg-card text-text-main border border-border-main rounded-2xl shadow-sm lg:shadow-lg p-3 lg:p-4">
      <div className="hidden lg:flex justify-between items-center px-4 py-3 border-b border-border-main">
        <h2 className="text-text-muted font-semibold text-sm">{t("menuTitle")}</h2>
      </div>

      <ul className="grid grid-cols-2 lg:grid-cols-1 lg:mt-2 gap-2 lg:gap-0">
        {items.map((item) => (
          <MenuItem key={item.id} item={item} />
        ))}
      </ul>
    </aside>
  );
}