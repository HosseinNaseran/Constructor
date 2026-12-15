import { Link } from "react-router-dom";
import BagItem from "../components/BagItem";
import Section from "../components/Section";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";

export default function Bag() {
  const { cartItems, removeFromCart, updateQuantity, totalAmount } = useCart();
  const { t } = useLanguage();

  return (
    <div className="w-full flex flex-col items-center mt-24 bg-surface text-text-main">
      <Section title={t("yourBag")}>
        {cartItems.length === 0 ? (
          <div className="text-center py-10 text-text-muted">
            <p className="mb-4">{t("emptyBag")}</p>
            <Link to="/catalog" className="text-brand font-semibold hover:underline">
              {t("continueShopping")}
            </Link>
          </div>
        ) : (
          <>
            <div className="flex flex-col">
              {cartItems.map((item) => (
                <BagItem
                  key={item.id}
                  item={item}
                  onQuantityChange={updateQuantity}
                  onRemove={removeFromCart}
                />
              ))}
            </div>
            <div className="flex justify-between items-center pt-8">
              <span className="text-text-muted font-medium">{t("totalAmount")}</span>
              <span className="text-text-main font-semibold text-lg">
                ${totalAmount.toFixed(2)}
              </span>
            </div>
            <Link
              to="/checkout"
              className="block w-full text-center mt-10 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              {t("proceedToCheckout")}
            </Link>
          </>
        )}
      </Section>
    </div>
  );
}