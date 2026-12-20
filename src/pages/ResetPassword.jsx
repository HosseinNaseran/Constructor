import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../components/Input";
import LoadingButton from "../components/LoadingButton";
import PageLoader from "../components/PageLoader";
import EmptyState from "../components/EmptyState";
import PasswordRules from "../components/PasswordRules";
import { useAuth } from "../context/authContext";
import { useLanguage } from "../context/LanguageContext";
import { useToast } from "../context/ToastContext";
import { isStrongPassword } from "../utils/password";

export default function ResetPassword() {
  const { user, resetPassword } = useAuth();
  const { notify } = useToast();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [waited, setWaited] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setWaited(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  const canSubmit = isStrongPassword(password) && password === confirm;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    setIsLoading(true);
    try {
      await resetPassword(password);
      notify(t("passwordUpdatedNotify"));
      navigate("/account", { replace: true });
    } catch (err) {
      notify(t(err.message, err.message), "error");
    } finally {
      setIsLoading(false);
    }
  };

  if (!user && !waited) return <PageLoader className="py-32 bg-surface" />;
  if (!user) {
    return (
      <EmptyState
        className="py-32 mt-20"
        message={t("resetLinkInvalidOrExpired")}
        actionTo="/login"
        actionLabel={t("backToLogin")}
      />
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md mx-auto mt-32 p-8 bg-card text-text-main border border-border-main rounded-2xl shadow-lg"
    >
      <h1 className="text-2xl font-bold text-text-main mb-5">{t("setNewPasswordTitle")}</h1>
      <Input
        id="new_password"
        type="password"
        label={t("newPasswordLabel")}
        autoComplete="new-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <PasswordRules password={password} />
      <Input
        id="confirm_password"
        type="password"
        label={t("confirmPasswordLabel")}
        autoComplete="new-password"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
        className="mb-5"
      />
      <LoadingButton
        type="submit"
        variant="primary"
        isLoading={isLoading}
        loadingText={t("saving")}
        disabled={!canSubmit}
        className="w-full font-semibold py-3 rounded-xl"
      >
        {t("updatePassword")}
      </LoadingButton>
    </form>
  );
}