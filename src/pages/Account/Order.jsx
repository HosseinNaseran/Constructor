import Section from "../../components/Section";
import PageLoader from "../../components/PageLoader";
import EmptyState from "../../components/EmptyState";
import useAsync from "../../hooks/useAsync";
import { orderService } from "../../services/accountService";
import { useLanguage } from "../../context/LanguageContext";

const STATUS_STYLES = {
  Processing: "bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400",
  Shipped: "bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-400",
  Delivered: "bg-green-100 dark:bg-green-950/60 text-green-700 dark:text-green-400",
  Cancelled: "bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-400",
};

function OrderCard({ order }) {
  const { t, lang } = useLanguage();

  const statusLabel =
    order.status === "Processing"
      ? t("statusProcessing")
      : order.status === "Shipped"
        ? t("statusShipped")
        : order.status === "Delivered"
          ? t("statusDelivered")
          : order.status === "Cancelled"
            ? t("statusCancelled")
            : order.status;

  return (
    <div className="border border-border-main bg-card rounded-xl p-5 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-center mb-4 border-b border-border-main pb-3">
        <div>
          <p className="font-bold text-text-main">
            {t("orderLabel")} #{order.id.slice(0, 6).toUpperCase()}
          </p>
          <p className="text-sm text-text-muted">
            {new Date(order.created_at).toLocaleDateString(lang === "fa" ? "fa-IR" : "en-US")}
          </p>
        </div>
        <span
          className={`text-xs font-bold px-3 py-1 rounded-full ${
            STATUS_STYLES[order.status] || "bg-subtle text-text-main"
          }`}
        >
          {statusLabel}
        </span>
      </div>

      <div className="space-y-2 mb-4">
        {order.order_items.map((item) => (
          <div
            key={item.id}
            className="flex justify-between gap-4 text-sm text-text-muted"
          >
            <span>
              {item.quantity}x {item.title}
            </span>
            <span className="shrink-0 text-text-main">
              ${(item.unit_price * item.quantity).toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      <p className="text-xs text-text-muted mb-3">
        {t("shipTo")} {order.address.receiver}, {order.address.city},{" "}
        {order.address.country}
      </p>

      <div className="flex justify-between items-center pt-3 border-t border-border-main">
        <span className="font-bold text-text-main">{t("total")}</span>
        <span className="font-bold text-blue-600">
          ${Number(order.total).toFixed(2)}
        </span>
      </div>
    </div>
  );
}

export default function Orders() {
  const { data: orders, error, isLoading } = useAsync(orderService.list, []);
  const { t } = useLanguage();

  let content;
  if (isLoading) content = <PageLoader size={28} className="py-10" />;
  else if (error)
    content = <p className="text-red-500 text-center py-10">{error}</p>;
  else if (!orders.length)
    content = (
      <EmptyState
        message={t("noOrdersYet")}
        actionTo="/catalog"
        actionLabel={t("startShopping")}
      />
    );
  else
    content = (
      <div className="space-y-4">
        {orders.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </div>
    );

  return (
    <div className="w-full flex flex-col items-center mt-10 bg-surface text-text-main">
      <h1 className="text-2xl text-text-main font-bold mb-8">{t("myOrders")}</h1>
      <Section title={t("orderHistory")}>{content}</Section>
    </div>
  );
}