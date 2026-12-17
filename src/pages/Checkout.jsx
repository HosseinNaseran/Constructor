import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/authContext";
import { useLanguage } from "../context/LanguageContext";
import { useToast } from "../context/ToastContext";
import { supabase } from "../services/supabaseClient";
import { addressService, orderService } from "../services/accountService";
import useAsync from "../hooks/useAsync";
import Card from "../components/Card";
import Input from "../components/Input";
import LoadingButton from "../components/LoadingButton";
import PageLoader from "../components/PageLoader";
import EmptyState from "../components/EmptyState";

const CONTACT_FIELDS = [
  { id: "name", labelKey: "fullName", type: "text" },
  { id: "phone", labelKey: "phone", type: "tel", placeholder: "+1 000 000" },
];

const loadCheckoutData = async (userId) => {
  const [addresses, { data: profile }] = await Promise.all([
    addressService.list(),
    supabase.from("profiles").select("first_name,last_name,phone").eq("id", userId).maybeSingle(),
  ]);
  return {
    addresses,
    profileContact: {
      name: [profile?.first_name, profile?.last_name].filter(Boolean).join(" "),
      phone: profile?.phone || "",
    },
  };
};

export default function Checkout() {
  const { cartItems, totalAmount, clearCart } = useCart();
  const { user } = useAuth();
  const { notify } = useToast();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const { data, error, isLoading } = useAsync(() => loadCheckoutData(user.id), [user.id]);
  const [selectedId, setSelectedId] = useState(null);
  const [edits, setEdits] = useState({}); // فقط چیزی که کاربر تغییر داده؛ بقیه از پروفایل
  const [isPlacing, setIsPlacing] = useState(false);

  if (isLoading) return <PageLoader className="py-32" />;
  if (error) return <p className="text-center text-red-500 py-32 mt-20">{error}</p>;
  if (cartItems.length === 0)
    return (
      <EmptyState
        className="py-32 mt-20"
        message={t("bagEmpty")}
        actionTo="/catalog"
        actionLabel={t("continueShopping")}
      />
    );

  const { addresses, profileContact } = data;
  const contact = { ...profileContact, ...edits };
  const selected =
    addresses.find((a) => a.id === selectedId) ?? addresses.find((a) => a.isDefault) ?? addresses[0];

  const handlePlaceOrder = async () => {
    if (!selected) return notify(t("selectShippingAddress"), "error");
    if (!contact.name.trim() || !contact.phone.trim())
      return notify(t("enterNameAndPhone"), "error");

    setIsPlacing(true);
    try {
      await orderService.placeOrder({
        address: selected,
        contact: { name: contact.name.trim(), phone: contact.phone.trim(), email: user.email },
      });
      clearCart();
      notify(t("orderPlacedSuccess"));
      navigate("/account/orders");
    } catch (err) {
      notify(err.message, "error");
    } finally {
      setIsPlacing(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-5 py-10 mt-20">
      <h1 className="text-3xl font-bold text-gray-800 mb-10">{t("checkoutTitle")}</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <Card title={t("contactSection")} className="space-y-4">
            {CONTACT_FIELDS.map(({ id, labelKey, ...rest }) => (
              <Input
                key={id}
                id={`contact_${id}`}
                label={t(labelKey)}
                value={contact[id]}
                onChange={(e) => setEdits((s) => ({ ...s, [id]: e.target.value }))}
                {...rest}
              />
            ))}
            <p className="text-xs text-gray-400">
              {t("orderUpdatesSentTo")} {user.email}
            </p>
          </Card>

          <Card
            title={t("shippingAddressSection")}
            action={
              <Link to="/account/addresses" className="text-sm text-blue-600 hover:underline">
                {addresses.length ? t("manage") : t("addAddress")}
              </Link>
            }
          >
            {addresses.length === 0 ? (
              <p className="text-sm text-gray-500">{t("noSavedAddress")}</p>
            ) : (
              <div className="space-y-3">
                {addresses.map((a) => (
                  <label
                    key={a.id}
                    className={`flex gap-3 p-4 border rounded-xl cursor-pointer text-sm ${
                      selected?.id === a.id ? "border-orange-300 bg-orange-50" : "border-gray-200"
                    }`}
                  >
                    <input
                      type="radio"
                      name="address"
                      checked={selected?.id === a.id}
                      onChange={() => setSelectedId(a.id)}
                      className="mt-1 accent-orange-500"
                    />
                    <span>
                      <span className="block font-bold text-gray-800">{a.title}</span>
                      <span className="block text-gray-600">{a.receiver}</span>
                      <span className="block text-gray-600 whitespace-pre-line">{a.address}</span>
                      <span className="block text-gray-600">
                        {[a.city, a.state, a.postalCode].filter(Boolean).join(", ")}, {a.country}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            )}
          </Card>

          <Card title={t("paymentMethodSection")}>
            <div className="flex items-center gap-3 p-4 border border-blue-200 bg-blue-50 rounded-xl">
              <input type="radio" checked readOnly className="w-4 h-4 accent-blue-600" />
              <span className="font-medium text-gray-800">{t("payOnDelivery")}</span>
            </div>
          </Card>
        </div>

        <Card title={t("orderSummarySection")} className="h-fit">
          <div className="space-y-3 mb-6">
            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between gap-4 text-sm">
                <span className="text-gray-600">
                  {item.quantity}x {item.title}
                </span>
                <span className="font-medium shrink-0">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-200 pt-4 flex justify-between items-center mb-6">
            <span className="font-bold text-gray-800">{t("total")}</span>
            <span className="font-bold text-xl text-blue-600">${totalAmount.toFixed(2)}</span>
          </div>
          <LoadingButton
            variant="primary"
            onClick={handlePlaceOrder}
            isLoading={isPlacing}
            loadingText={t("placingOrder")}
            className="w-full font-bold py-4 rounded-xl shadow-lg"
          >
            {t("placeOrder")}
          </LoadingButton>
        </Card>
      </div>
    </div>
  );
}