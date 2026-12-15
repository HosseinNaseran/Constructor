import { useEffect, useState } from "react";
import Section from "../../components/Section";
import Spinner from "../../components/Spinner";
import { useToast } from "../../context/ToastContext";
import { useLanguage } from "../../context/LanguageContext";
import { notificationService } from "../../services/accountService";
import { timeAgo } from "../../utils/time";

export default function Notifications() {
  const { notify } = useToast();
  const { t, lang } = useLanguage();
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    notificationService
      .list()
      .then((data) => !ignore && setItems(data))
      .catch((err) => !ignore && notify(err.message, "error"))
      .finally(() => !ignore && setIsLoading(false));
    return () => {
      ignore = true;
    };
  }, [notify]);

  const unread = items.filter((n) => !n.is_read).length;

  const markAllRead = async () => {
    try {
      await notificationService.markAllRead();
      setItems((prev) => prev.map((n) => ({ ...n, is_read: true })));
    } catch (err) {
      notify(err.message, "error");
    }
  };

  return (
    <Section title={t("notificationsTitle")}>
      {isLoading ? (
        <div className="flex justify-center py-10 text-blue-600">
          <Spinner size={28} />
        </div>
      ) : items.length === 0 ? (
        <p className="text-text-muted text-center py-6">
          {t("noNotifications")}
        </p>
      ) : (
        <>
          {unread > 0 && (
            <button
              onClick={markAllRead}
              className="text-sm text-blue-600 hover:underline mb-4 cursor-pointer"
            >
              {t("markAllRead")} ({unread})
            </button>
          )}
          <div className="space-y-4">
            {items.map((n) => (
              <div
                key={n.id}
                className={`p-4 rounded-2xl border flex flex-col gap-2 ${
                  n.is_read
                    ? "border-border-main bg-card"
                    : "border-brand/50 bg-brand-soft/40"
                }`}
              >
                <h3 className="font-bold text-text-main flex items-center gap-2">
                  {!n.is_read && (
                    <span className="w-2 h-2 rounded-full bg-brand shrink-0" />
                  )}
                  {n.title}
                </h3>
                <p className="text-sm text-text-muted">{n.message}</p>
                <span className="text-xs text-text-muted/80">
                  {timeAgo(n.created_at, lang, t("justNow"))}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </Section>
  );
}
