import { useParams } from "react-router-dom";
import ProductList from "../components/ProductList";

export default function ProductsCatalog({ mode = "" }) {
  const { category, query } = useParams();

  const title =
    mode === "sale"
      ? "Sale"
      : mode === "new"
        ? "New Arrivals"
        : query
          ? `Results for “${query}”`
          : category
            ? category.replace(/-/g, " ")
            : "All Products";

  return (
    <div className="w-full max-w-[1300px] mx-auto px-5 pt-28">
      <h1 className="text-2xl font-bold text-gray-700 capitalize mb-6">{title}</h1>
      <ProductList category={category || ""} query={query || ""} mode={mode} />
    </div>
  );
}