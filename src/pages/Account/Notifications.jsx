import { useEffect, useState } from "react";
import Section from "../../components/Section";
import Spinner from "../../components/Spinner";
import { useToast } from "../../context/ToastContext";
import { notificationService } from "../../services/accountService";

const timeAgo = (iso) => {
  const diff = (new Date(iso) - Date.now()) / 1000;
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  for (const [unit, secs] of [["day", 86400], ["hour", 3600], ["minute", 60]]) {
    if (Math.abs(diff) >= secs) return rtf.format(Math.round(diff / secs), unit);
  }
  return "just now";
};

export default function Notifications() {
  const { notify } = useToast();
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
    <Section title="Notifications">
      {isLoading ? (
        <div className="flex justify-center py-10 text-blue-600">
          <Spinner size={28} />
        </div>
      ) : items.length === 0 ? (
        <p className="text-gray-500 text-center py-6">You have no notifications.</p>
      ) : (
        <>
          {unread > 0 && (
            <button onClick={markAllRead} className="text-sm text-blue-600 hover:underline mb-4">
              Mark all as read ({unread})
            </button>
          )}
          <div className="space-y-4">
            {items.map((n) => (
              <div
                key={n.id}
                className={`p-4 rounded-2xl border flex flex-col gap-2 ${
                  n.is_read ? "border-gray-200" : "border-orange-300 bg-orange-50"
                }`}
              >
                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                  {!n.is_read && <span className="w-2 h-2 rounded-full bg-[#FF5C35]" />}
                  {n.title}
                </h3>
                <p className="text-sm text-gray-500">{n.message}</p>
                <span className="text-xs text-gray-400">{timeAgo(n.created_at)}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </Section>
  );
}