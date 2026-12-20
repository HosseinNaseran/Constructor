import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  FiHeart,
  FiMessageSquare,
  FiRotateCcw,
  FiSliders,
  FiTrendingDown,
  FiTruck,
} from "react-icons/fi";
import { FaHeart, FaStar } from "react-icons/fa";
import { getProductById } from "../api/product";
import ProductGallery from "../components/ProductGallery";
import Accordion from "../components/Accordion";
import Spinner from "../components/Spinner";
import Modal from "../components/Modal";
import LoadingButton from "../components/LoadingButton";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useCompare } from "../context/CompareContext";
import { useAuth } from "../context/authContext";
import { useToast } from "../context/ToastContext";
import { useLanguage } from "../context/LanguageContext";
import { shopService } from "../services/shopService";
import { finalPrice, hasDiscount } from "../utils/price";
import ProductQA from "../components/ProductQA";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { notify } = useToast();
  const { t, getCategoryLabel } = useLanguage();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { items: compareItems, isInCompare, toggleCompare } = useCompare();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const [alertOpen, setAlertOpen] = useState(false);
  const [targetPrice, setTargetPrice] = useState("");
  const [isSavingAlert, setIsSavingAlert] = useState(false);

  useEffect(() => {
    let ignore = false;
    (async () => {
      setIsLoading(true);
      setError("");
      const data = await getProductById(id);
      if (ignore) return;
      if (data) setProduct(data);
      else setError(t("productNotFound"));
      setIsLoading(false);
    })();
    return () => {
      ignore = true;
    };
  }, [id, t]);

  if (isLoading) {
    return (
      <div className="flex justify-center py-20 text-blue-600 w-full">
        <Spinner size={32} />
      </div>
    );
  }
  if (error)
    return <p className="text-center py-20 text-red-500 w-full">{error}</p>;
  if (!product) return null;

  const price = finalPrice(product);
  const inStock = product.stock > 0;

  const handleCompare = () => {
    const result = toggleCompare(product);
    if (result === "full") notify(t("compareLimitError"), "error");
    else
      notify(
        result === "added" ? t("addedToCompare") : t("removedFromCompare")
      );
  };

  const openAlert = () => {
    if (!user) {
      navigate("/login", {
        state: { from: { pathname: `/product/${product.id}` } },
      });
      return;
    }
    setTargetPrice(String(Math.floor(price * 0.9)));
    setAlertOpen(true);
  };

  const saveAlert = async (e) => {
    e.preventDefault();
    const value = Number(targetPrice);
    if (!value || value <= 0) return notify(t("invalidPriceError"), "error");
    if (value >= price)
      return notify(t("targetPriceLowerError"), "error");

    setIsSavingAlert(true);
    try {
      await shopService.createPriceAlert({
        productId: product.id,
        productTitle: product.title,
        targetPrice: value,
      });
      notify(t("alertSavedNotify"));
      setAlertOpen(false);
    } catch (err) {
      notify(err.message, "error");
    } finally {
      setIsSavingAlert(false);
    }
  };

  return (
    <div className="w-full max-w-[1300px] mx-auto px-4 md:px-5 pt-8 mt-10 overflow-hidden bg-surface text-text-main">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center m-4 md:m-8 gap-4 text-sm text-text-muted">
        <div className="flex flex-wrap gap-2 items-center capitalize">
          <Link to="/" className="hover:text-text-main">
            {t("home")}
          </Link>
          <span className="rtl:rotate-180">›</span>
          <Link to="/catalog" className="hover:text-text-main">
            {t("products")}
          </Link>
          <span className="rtl:rotate-180">›</span>
          <Link
            to={`/catalog/${product.category}`}
            className="hover:text-text-main"
          >
            {getCategoryLabel(product.category)}
          </Link>
          <span className="rtl:rotate-180">›</span>
          <span className="text-brand font-medium line-clamp-1">
            {product.title}
          </span>
        </div>

        <div className="flex gap-4 md:gap-6 shrink-0 items-center">
          <button
            onClick={handleCompare}
            className={`flex items-center gap-2 transition-colors cursor-pointer ${
              isInCompare(product.id) ? "text-brand" : "hover:text-brand"
            }`}
          >
            <FiSliders /> {t("compare")}
          </button>
          {compareItems.length >= 2 && (
            <Link to="/compare" className="text-xs text-brand hover:underline">
              {t("view")} ({compareItems.length})
            </Link>
          )}
          <button
            onClick={openAlert}
            className="flex items-center gap-2 hover:text-brand transition-colors cursor-pointer"
          >
            <FiTrendingDown /> {t("priceDrop")}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
        <ProductGallery key={product.id} images={product.images} />

        <div className="flex flex-col">
          {hasDiscount(product) && (
            <span className="bg-brand-soft text-brand text-xs font-semibold px-3 py-1.5 rounded-md w-fit mb-4">
              {Math.round(product.discountPercentage)}% {t("off")}
            </span>
          )}

          <h1 className="text-2xl md:text-4xl font-bold text-text-main leading-tight mb-3">
            {product.title}
          </h1>

          <div className="flex items-center gap-2 mb-4 text-sm text-text-muted">
            <FaStar className="text-yellow-400" />
            <span>{product.rating}</span>
            <span>
              · {product.reviews?.length || 0} {t("reviews")}
            </span>
            {product.brand && <span>· {product.brand}</span>}
          </div>

          <div className="flex items-end gap-4 mb-6">
            <span className="text-2xl md:text-3xl font-bold text-text-main">
              ${price}
            </span>
            {hasDiscount(product) && (
              <span className="text-lg md:text-xl text-text-muted line-through mb-1">
                ${product.price}
              </span>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <button
              disabled={!inStock}
              onClick={() => {
                addToCart(product);
                notify(t("addedToBagNotify"));
              }}
              className="flex-1 bg-brand hover:bg-brand-dark disabled:bg-subtle disabled:text-text-muted disabled:cursor-not-allowed text-white font-semibold py-3 md:py-4 rounded-xl transition-colors shadow-[0_8px_20px_rgba(255,92,53,0.3)] cursor-pointer"
            >
              {inStock ? t("addToBag") : t("outOfStock")}
            </button>
            <button
              onClick={() => toggleWishlist(product)}
              aria-label={t("toggleWishlist")}
              className={`w-full sm:w-14 h-12 sm:h-14 flex items-center justify-center rounded-xl transition-colors cursor-pointer ${
                isInWishlist(product.id)
                  ? "bg-red-50 dark:bg-red-950/40 text-red-500 border border-red-200 dark:border-red-900/50"
                  : "liquid-glass text-brand hover:bg-subtle/80"
              }`}
            >
              <span className="relative z-10 flex items-center justify-center">
                {isInWishlist(product.id) ? (
                  <FaHeart size={22} />
                ) : (
                  <FiHeart size={24} />
                )}
              </span>
            </button>
          </div>

          <div className="liquid-glass rounded-2xl p-4 md:p-6 flex flex-col sm:flex-row mb-6">
            <div className="relative z-10 flex-1 border-b sm:border-b-0 sm:border-e border-border-main/60 pb-4 sm:pb-0 sm:pe-6 mb-4 sm:mb-0">
              <div className="w-10 h-10 bg-subtle/80 rounded-lg flex items-center justify-center text-text-muted mb-3">
                <FiTruck size={20} />
              </div>
              <p className="text-xs text-text-muted mb-1">{t("shippingLabel")}</p>
              <p className="text-sm font-semibold text-text-main mb-1">
                {product.shippingInformation || t("shipping")}
              </p>
              <p
                className={`text-xs font-medium ${
                  inStock
                    ? "text-green-600 dark:text-green-400"
                    : "text-red-500"
                }`}
              >
                {product.availabilityStatus ||
                  (inStock ? t("inStock") : t("outOfStock"))}
              </p>
            </div>
            <div className="relative z-10 flex-1 sm:ps-6">
              <div className="w-10 h-10 bg-subtle/80 rounded-lg flex items-center justify-center text-text-muted mb-3">
                <FiRotateCcw size={20} />
              </div>
              <p className="text-xs text-text-muted mb-1">{t("returnsLabel")}</p>
              <p className="text-sm font-semibold text-text-main mb-1">
                {product.returnPolicy || t("returns")}
              </p>
              <p className="text-xs text-text-main font-medium">
                {product.warrantyInformation || t("warranty")}
              </p>
            </div>
          </div>

          <div className="liquid-glass rounded-2xl p-4 md:p-5 flex items-center gap-3">
            <FiMessageSquare size={20} className="relative z-10 text-text-muted shrink-0" />
            <p className="relative z-10 text-xs md:text-sm text-text-muted">
              {t("needHelp")}{" "}
              <button
                onClick={() => navigate("/support")}
                className="font-semibold text-text-main hover:underline cursor-pointer"
              >
                {t("contactUs")}
              </button>
            </p>
          </div>
        </div>
      </div>

      <div className="my-8 md:my-12 space-y-4 md:space-y-6">
        <Accordion title={t("productInfo")} defaultOpen>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-12 mt-4">
            <div className="md:col-span-1 space-y-4 md:space-y-8">
              <p className="font-semibold text-text-main text-sm">
                {t("overview")}
              </p>
              <p className="font-semibold text-text-main text-sm">
                {t("highlights")}
              </p>
            </div>
            <div className="md:col-span-3 space-y-4 md:space-y-8">
              <p className="text-sm text-text-muted leading-relaxed">
                {product.description}
              </p>
              <ul className="space-y-2 md:space-y-4 text-xs md:text-sm text-text-muted font-medium">
                <li>
                  <span className="text-text-main">{t("brand")}:</span>{" "}
                  {product.brand || "—"}
                </li>
                <li>
                  <span className="text-text-main">{t("category")}:</span>{" "}
                  {getCategoryLabel(product.category)}
                </li>
                <li>
                  <span className="text-text-main">{t("stock")}:</span>{" "}
                  {product.stock} {t("unitsAvailable")}
                </li>
                <li>
                  <span className="text-text-main">{t("rating")}:</span>{" "}
                  {product.rating} / 5
                </li>
              </ul>
            </div>
          </div>
        </Accordion>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 items-start">
          <Accordion title={t("specifications")}>
            <ul className="space-y-3 text-sm text-text-muted">
              {product.sku && (
                <li>
                  <span className="text-text-main">{t("sku")}:</span>{" "}
                  {product.sku}
                </li>
              )}
              {product.weight && (
                <li>
                  <span className="text-text-main">{t("weight")}:</span>{" "}
                  {product.weight}
                </li>
              )}
              {product.dimensions && (
                <li>
                  <span className="text-text-main">{t("dimensions")}:</span>{" "}
                  {product.dimensions.width} × {product.dimensions.height} ×{" "}
                  {product.dimensions.depth}
                </li>
              )}
              {product.minimumOrderQuantity && (
                <li>
                  <span className="text-text-main">{t("minOrder")}:</span>{" "}
                  {product.minimumOrderQuantity}
                </li>
              )}
              {product.tags?.length > 0 && (
                <li>
                  <span className="text-text-main">{t("tags")}:</span>{" "}
                  {product.tags.join(", ")}
                </li>
              )}
            </ul>
          </Accordion>

          <Accordion title={`${t("reviews")} (${product.reviews?.length || 0})`}>
            {product.reviews?.length ? (
              <ul className="space-y-5">
                {product.reviews.map((r, i) => (
                  <li key={i} className="text-sm">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-text-main">
                        {r.reviewerName}
                      </span>
                      <span className="flex items-center gap-1 text-text-muted">
                        <FaStar className="text-yellow-400" /> {r.rating}
                      </span>
                    </div>
                    <p className="text-text-muted">{r.comment}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-text-muted">{t("noReviewsYet")}</p>
            )}
          </Accordion>

          <Accordion title={t("qaTitle")}>
            <ProductQA productId={product.id} />
          </Accordion>
        </div>
      </div>

      <Modal
        isOpen={alertOpen}
        onClose={() => setAlertOpen(false)}
        title={t("priceDropAlert")}
      >
        <form onSubmit={saveAlert} className="flex flex-col gap-4">
          <p className="text-sm text-text-muted">
            {t("currentPriceText")} <b>${price}</b>. {t("targetPriceDesc")}
          </p>
          <input
            type="number"
            min="1"
            step="0.01"
            value={targetPrice}
            onChange={(e) => setTargetPrice(e.target.value)}
            className="border border-border-main/70 bg-white/60 dark:bg-white/10 text-text-main rounded-2xl px-4 py-2.5 outline-0 focus:border-brand transition-colors"
            placeholder={t("targetPricePlaceholder")}
          />
          <LoadingButton
            type="submit"
            isLoading={isSavingAlert}
            loadingText={t("saving")}
            className="bg-brand hover:bg-brand-dark text-white font-semibold py-3 rounded-xl cursor-pointer transition-colors"
          >
            {t("saveAlert")}
          </LoadingButton>
        </form>
      </Modal>
    </div>
  );
}