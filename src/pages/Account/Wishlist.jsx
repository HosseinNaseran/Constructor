import { useWishlist } from "../../context/WishlistContext";
import { useLanguage } from "../../context/LanguageContext";
import ProductList from "../../components/ProductList";
import Section from "../../components/Section";

export default function Wishlist() {
  const { wishlistItems } = useWishlist();
  const { t } = useLanguage();

  return (
    <div className="w-full flex flex-col items-center mt-10 bg-surface text-text-main">
      <h1 className="text-2xl text-text-main font-bold mb-8">{t("myWishlist")}</h1>
      <Section title={t("savedItems")}>
        {wishlistItems.length === 0 ? (
          <p className="text-center text-text-muted py-10">
            {t("emptyWishlist")}
          </p>
        ) : (
          <ProductList items={wishlistItems} showControls={false} compact />
        )}
      </Section>
    </div>
  );
}