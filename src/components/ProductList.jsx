import { useMemo, useState } from "react";
import {
  getNewProducts,
  getProductsByCategory,
  getSaleProducts,
  searchProducts,
} from "../api/product";
import { finalPrice } from "../utils/price";
import useAsync from "../hooks/useAsync";
import { useLanguage } from "../context/LanguageContext";
import ProductCard from "./ProductCard";
import ProductCardSkeleton from "./ProductCardSkeleton";
import EmptyState from "./EmptyState";
import ErrorState from "./ErrorState";

const PAGE_SIZE = 12;
const NO_PRODUCTS = []; // stable reference so useMemo deps do not change every render
const GRID = "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 w-full";

const SORTS = {
  default: { labelKey: "sortFeatured", fn: null },
  "price-asc": { labelKey: "sortPriceAsc", fn: (a, b) => finalPrice(a) - finalPrice(b) },
  "price-desc": { labelKey: "sortPriceDesc", fn: (a, b) => finalPrice(b) - finalPrice(a) },
  rating: { labelKey: "sortTopRated", fn: (a, b) => b.rating - a.rating },
  discount: { labelKey: "sortDiscount", fn: (a, b) => b.discountPercentage - a.discountPercentage },
};

const selectClass =
  "border border-border-main bg-card text-text-main rounded-full px-4 py-2 text-sm outline-0 cursor-pointer";

const loadProducts = ({ mode, query, category }) => {
  if (mode === "sale") return getSaleProducts();
  if (mode === "new") return getNewProducts();
  if (query) return searchProducts(query);
  return getProductsByCategory(category);
};

function PageButton({ children, ...props }) {
  return (
    <button
      {...props}
      className="px-4 py-2 rounded-full border border-border-main text-text-main disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
    >
      {children}
    </button>
  );
}

export default function ProductList({
  items,
  category = "",
  query = "",
  mode = "",
  showControls = true,
  compact = false,
}) {
  const { t, lang } = useLanguage();
  const fmt = (n) => n.toLocaleString(lang === "fa" ? "fa" : "en");

  const [sort, setSort] = useState("default");
  const [brand, setBrand] = useState("");
  const [page, setPage] = useState(1);

  const { data: fetched, isLoading, error, reload } = useAsync(
    () => (items ? Promise.resolve([]) : loadProducts({ mode, query, category })),
    [items, mode, query, category]
  );

  const products = items ?? fetched ?? NO_PRODUCTS;

  const brands = useMemo(
    () => [...new Set(products.map((p) => p.brand).filter(Boolean))].sort(),
    [products]
  );

  const visible = useMemo(() => {
    const list = brand ? products.filter((p) => p.brand === brand) : products;
    const sorter = SORTS[sort].fn;
    return sorter ? [...list].sort(sorter) : list;
  }, [products, brand, sort]);

  const totalPages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const pageItems = visible.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const changeFilter = (setter) => (e) => {
    setter(e.target.value);
    setPage(1);
  };

  const goToPage = (next) => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!items && isLoading) {
    return (
      <div className={GRID}>
        {Array.from({ length: 8 }, (_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }
  if (!items && error) return <ErrorState onRetry={reload} />;
  if (products.length === 0) return <EmptyState message={t("noProductsFound")} />;

  return (
    <div className={`w-full ${compact ? "" : "pb-16"}`}>
      {showControls && (
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <p className="text-sm text-text-muted">
            {fmt(visible.length)} {t("productsCount")}
          </p>
          <div className="flex flex-wrap gap-3">
            {brands.length > 1 && (
              <select
                aria-label={t("brand")}
                value={brand}
                onChange={changeFilter(setBrand)}
                className={selectClass}
              >
                <option value="">{t("allBrands")}</option>
                {brands.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            )}
            <select
              aria-label={t("sortBy")}
              value={sort}
              onChange={changeFilter(setSort)}
              className={selectClass}
            >
              {Object.entries(SORTS).map(([key, { labelKey }]) => (
                <option key={key} value={key}>
                  {t(labelKey)}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      <div className={GRID}>
        {pageItems.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-10 text-sm">
          <PageButton disabled={page === 1} onClick={() => goToPage(page - 1)}>
            {t("previous")}
          </PageButton>
          <span className="text-text-muted">
            {fmt(page)} / {fmt(totalPages)}
          </span>
          <PageButton disabled={page === totalPages} onClick={() => goToPage(page + 1)}>
            {t("next")}
          </PageButton>
        </div>
      )}
    </div>
  );
}