import { useState } from "react";
import Input from "../Input";
import LoadingButton from "../LoadingButton";
import PasswordRules from "../PasswordRules";
import { useAuth } from "../../context/authContext";
import { useLanguage } from "../../context/LanguageContext";
import { isStrongPassword } from "../../utils/password";

const FIELDS = [
  {
    id: "current",
    labelKey: "currentPasswordLabel",
    placeholderKey: "currentPasswordPlaceholder",
    autoComplete: "current-password",
  },
  {
    id: "next",
    labelKey: "newPasswordLabel",
    placeholderKey: "newPasswordPlaceholder",
    autoComplete: "new-password",
  },
  {
    id: "confirm",
    labelKey: "confirmPasswordLabel",
    placeholderKey: "confirmPasswordPlaceholder",
    autoComplete: "new-password",
  },
];

export default function ChangePassword({ onClose }) {
  const { user, changePassword } = useAuth();
  const { t } = useLanguage();
  const [form, setForm] = useState({ current: "", next: "", confirm: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const canSubmit =
    form.current.length > 0 && isStrongPassword(form.next) && form.next === form.confirm;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit || isLoading) return;

    setError("");
    setIsLoading(true);
    try {
      await changePassword(user.email, form.current, form.next);
      setSuccess(true);
      setTimeout(onClose, 1200);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="text-text-main">
      <p className="text-sm text-text-muted text-center mb-6 leading-6">
        {t("passwordRulesHint")}
      </p>

      {FIELDS.map(({ id, labelKey, placeholderKey, ...rest }) => (
        <div key={id}>
          <Input
            id={id}
            type="password"
            label={t(labelKey)}
            placeholder={t(placeholderKey)}
            value={form[id]}
            onChange={(e) => setForm((f) => ({ ...f, [id]: e.target.value }))}
            disabled={isLoading}
            className="mb-4"
            {...rest}
          />
          {id === "next" && <PasswordRules password={form.next} />}
        </div>
      ))}

      {form.confirm && form.next !== form.confirm && (
        <p className="text-xs text-red-500 dark:text-red-400 mb-4">
          {t("passwordMismatchError")}
        </p>
      )}
      {error && (
        <p className="text-xs text-red-500 dark:text-red-400 mb-4">
          {t(error, error)}
        </p>
      )}
      {success && (
        <p className="text-xs text-green-600 dark:text-green-400 mb-4">
          {t("passwordChangedSuccess")}
        </p>
      )}

      <LoadingButton
        type="submit"
        variant="primary"
        isLoading={isLoading}
        loadingText={t("changingPassword")}
        disabled={!canSubmit || success}
        className="w-full py-3 rounded-xl font-semibold transition-colors"
      >
        {t("changePassword")}
      </LoadingButton>
    </form>
  );
}