import { useParams } from "react-router-dom";
import ProductList from "../components/ProductList";
import { useLanguage } from "../context/LanguageContext";

export default function ProductsCatalog({ mode = "" }) {
  const { category, query } = useParams();
  const { t } = useLanguage();

  const title =
    mode === "sale"
      ? t("sale")
      : mode === "new"
        ? t("newArrivals")
        : query
          ? `${t("resultsFor")} “${query}”`
          : category
            ? category.replace(/-/g, " ")
            : t("allProducts");

  return (
    <div className="w-full max-w-[1300px] mx-auto px-5 pt-28 bg-surface text-text-main">
      <h1 className="text-2xl font-bold capitalize mb-6">{title}</h1>
      <ProductList
        key={`${mode}|${category || ""}|${query || ""}`}
        category={category || ""}
        query={query || ""}
        mode={mode}
      />
    </div>
  );
}