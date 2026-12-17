import { matchPath, useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { infoPages } from "../constants/infoPages";
import useDocumentTitle from "../hooks/useDocumentTitle";

// static routes: path -> translation key
const STATIC_TITLES = {
  "/login": "login",
  "/reset-password": "setNewPassword",
  "/compare": "compareProducts",
  "/support": "customerService",
  "/sale": "sale",
  "/new-arrivals": "newArrivals",
  "/catalog": "allProducts",
  "/bag": "yourBag",
  "/checkout": "checkout",
  "/account": "account",
  "/account/orders": "myOrders",
  "/account/privacy": "privacyTitle",
  "/account/addresses": "addressesTitle",
  "/account/notifications": "notificationsTitle",
  "/account/wishlist": "myWishlist",
};

function resolveTitle(pathname, { t, getCategoryLabel }) {
  if (pathname === "/") return "";
  if (matchPath("/product/:id", pathname)) return null; // ProductDetail sets its own

  const key = STATIC_TITLES[pathname.replace(/\/$/, "").toLowerCase()];
  if (key) return t(key);

  const category = matchPath("/catalog/:category", pathname);
  if (category) return getCategoryLabel(category.params.category);

  const search = matchPath("/search/:query", pathname);
  if (search) return `${t("resultsFor")} “${search.params.query}”`;

  const info = matchPath("/info/:slug", pathname);
  if (info) return infoPages[info.params.slug]?.title ?? t("pageNotFound");

  return t("pageNotFound");
}

// Renders nothing; keeps document.title in sync with the current route and language
export default function DocumentTitle() {
  const { pathname } = useLocation();
  const language = useLanguage();
  useDocumentTitle(resolveTitle(pathname, language));
  return null;
}
