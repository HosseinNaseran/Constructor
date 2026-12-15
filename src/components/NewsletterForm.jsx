import { useState } from "react";
import { MdMail } from "react-icons/md";
import LoadingButton from "./LoadingButton";
import { shopService } from "../services/shopService";
import { useToast } from "../context/ToastContext";
import { useLanguage } from "../context/LanguageContext";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { notify } = useToast();
  const { t } = useLanguage();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await shopService.subscribe(email);
      notify(t("subscribedSuccess"));
      setEmail("");
    } catch (err) {
      notify(err.message, "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-xs">
      <p className="text-sm font-semibold text-text-muted">
        {t("newsletterTitle")}
      </p>
      <div className="rounded-3xl border border-border-main bg-card px-4 py-2.5 flex items-center gap-2">
        <MdMail className="text-text-muted shrink-0" />
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t("yourEmail")}
          className="outline-0 text-sm w-full min-w-0 bg-transparent text-text-main placeholder:text-text-muted/70"
        />
      </div>
      <LoadingButton
        type="submit"
        isLoading={isLoading}
        loadingText={t("subscribing")}
        className="py-2.5 px-4 text-sm font-bold text-white bg-brand hover:bg-brand-dark rounded-3xl transition-colors cursor-pointer"
      >
        {t("subscribe")}
      </LoadingButton>
    </form>
  );
}