import { useMemo, useState } from "react";
import {
  getNewProducts,
  getProductsByCategory,
  getSaleProducts,
  searchProducts,
} from "../api/product";
import { finalPrice } from "../utils/price";
import useAsync from "../hooks/useAsync";
import ProductCard from "./ProductCard";
import PageLoader from "./PageLoader";
import EmptyState from "./EmptyState";

const PAGE_SIZE = 12;
const SORTS = {
  default: { label: "Featured", fn: null },
  "price-asc": { label: "Price: low to high", fn: (a, b) => finalPrice(a) - finalPrice(b) },
  "price-desc": { label: "Price: high to low", fn: (a, b) => finalPrice(b) - finalPrice(a) },
  rating: { label: "Top rated", fn: (a, b) => b.rating - a.rating },
  discount: { label: "Biggest discount", fn: (a, b) => b.discountPercentage - a.discountPercentage },
};

const selectClass = "border border-gray-300 rounded-full px-4 py-2 text-sm outline-0 bg-white";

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
      className="px-4 py-2 rounded-full border border-gray-300 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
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
  const [sort, setSort] = useState("default");
  const [brand, setBrand] = useState("");
  const [page, setPage] = useState(1);

  const { data: fetched, isLoading } = useAsync(
    () => (items ? Promise.resolve([]) : loadProducts({ mode, query, category })),
    [items, mode, query, category]
  );

  const products = items ?? fetched ?? [];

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

  if (!items && isLoading) return <PageLoader />;
  if (products.length === 0) return <EmptyState message="No products found." />;

  return (
    <div className={`w-full ${compact ? "" : "pb-16"}`}>
      {showControls && (
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <p className="text-sm text-gray-500">{visible.length} products</p>
          <div className="flex flex-wrap gap-3">
            {brands.length > 1 && (
              <select value={brand} onChange={changeFilter(setBrand)} className={selectClass}>
                <option value="">All brands</option>
                {brands.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            )}
            <select value={sort} onChange={changeFilter(setSort)} className={selectClass}>
              {Object.entries(SORTS).map(([key, { label }]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 w-full">
        {pageItems.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-10 text-sm">
          <PageButton disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
            Previous
          </PageButton>
          <span className="text-gray-600">
            {page} / {totalPages}
          </span>
          <PageButton disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}>
            Next
          </PageButton>
        </div>
      )}
    </div>
  );
}