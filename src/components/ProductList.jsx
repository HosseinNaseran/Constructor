import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  getNewProducts,
  getProductsByCategory,
  getSaleProducts,
  searchProducts,
} from "../api/product";
import { finalPrice, hasDiscount } from "../utils/price";
import Spinner from "./Spinner";

const PAGE_SIZE = 12;
const SORTS = {
  default: { label: "Featured", fn: null },
  "price-asc": { label: "Price: low to high", fn: (a, b) => finalPrice(a) - finalPrice(b) },
  "price-desc": { label: "Price: high to low", fn: (a, b) => finalPrice(b) - finalPrice(a) },
  rating: { label: "Top rated", fn: (a, b) => b.rating - a.rating },
  discount: { label: "Biggest discount", fn: (a, b) => b.discountPercentage - a.discountPercentage },
};

// items: اگر داده شود (مثل Wishlist) دیگر چیزی fetch نمی‌شود
export default function ProductList({
  items,
  category = "",
  query = "",
  mode = "",
  showControls = true,
  compact = false,
}) {
  const [fetched, setFetched] = useState([]);
  const [isLoading, setIsLoading] = useState(!items);
  const [sort, setSort] = useState("default");
  const [brand, setBrand] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (items) return;
    let ignore = false;
    (async () => {
      setIsLoading(true);
      let data;
      if (mode === "sale") data = await getSaleProducts();
      else if (mode === "new") data = await getNewProducts();
      else if (query) data = await searchProducts(query);
      else data = await getProductsByCategory(category);
      if (ignore) return;
      setFetched(data);
      setBrand("");
      setSort("default");
      setPage(1);
      setIsLoading(false);
    })();
    return () => {
      ignore = true;
    };
  }, [items, category, query, mode]);

  const products = items ?? fetched;

  const brands = useMemo(
    () => [...new Set(products.map((p) => p.brand).filter(Boolean))].sort(),
    [products]
  );

  const visible = useMemo(() => {
    let list = brand ? products.filter((p) => p.brand === brand) : products;
    const sorter = SORTS[sort].fn;
    return sorter ? [...list].sort(sorter) : list;
  }, [products, brand, sort]);

  const totalPages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const pageItems = visible.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  if (isLoading) {
    return (
      <div className="flex justify-center py-20 text-blue-600">
        <Spinner size={32} />
      </div>
    );
  }

  if (products.length === 0) {
    return <p className="text-center py-10 text-gray-500">No products found.</p>;
  }

  return (
    <div className={`w-full ${compact ? "" : "pb-16"}`}>
      {showControls && (
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <p className="text-sm text-gray-500">{visible.length} products</p>
          <div className="flex flex-wrap gap-3">
            {brands.length > 1 && (
              <select
                value={brand}
                onChange={(e) => {
                  setBrand(e.target.value);
                  setPage(1);
                }}
                className="border border-gray-300 rounded-full px-4 py-2 text-sm outline-0 bg-white"
              >
                <option value="">All brands</option>
                {brands.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            )}
            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                setPage(1);
              }}
              className="border border-gray-300 rounded-full px-4 py-2 text-sm outline-0 bg-white"
            >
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
          <Link
            to={`/product/${p.id}`}
            key={p.id}
            className="relative p-8 flex flex-col items-center shadow-sm border border-gray-100 rounded-2xl bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            {hasDiscount(p) && (
              <span className="absolute top-3 left-3 bg-[#FF5C35] text-white text-[11px] font-bold px-2 py-1 rounded-full">
                -{Math.round(p.discountPercentage)}%
              </span>
            )}
            <div className="w-36 h-36 mb-4 flex items-center justify-center">
              <img src={p.thumbnail} alt={p.title} loading="lazy" className="max-w-full max-h-full object-contain" />
            </div>
            <span className="font-medium text-sm text-gray-800 text-center line-clamp-2 h-10 mb-2">
              {p.title}
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-[#FF5C35] font-bold">${finalPrice(p)}</span>
              {hasDiscount(p) && (
                <span className="text-xs text-gray-400 line-through">${p.price}</span>
              )}
            </div>
          </Link>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-10 text-sm">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-4 py-2 rounded-full border border-gray-300 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <span className="text-gray-600">
            {page} / {totalPages}
          </span>
          <button
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="px-4 py-2 rounded-full border border-gray-300 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}