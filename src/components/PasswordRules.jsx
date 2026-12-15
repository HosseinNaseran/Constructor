import { FiCheck, FiX } from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext";
import { getPasswordRules } from "../utils/password";

export default function PasswordRules({ password }) {
  const { t } = useLanguage();

  return (
    <div className="mt-3 mb-5 space-y-1.5">
      {getPasswordRules(password).map((rule) => (
        <div
          key={rule.key}
          className={`flex items-center gap-2 text-xs ${
            rule.valid ? "text-green-600 dark:text-green-400" : "text-text-muted"
          }`}
        >
          {rule.valid ? <FiCheck size={14} /> : <FiX size={14} />}
          <span>{t(rule.key)}</span>
        </div>
      ))}
    </div>
  );
}