import { Link } from "react-router-dom";
import { useCompare } from "../context/CompareContext";
import { useLanguage } from "../context/LanguageContext";
import { finalPrice } from "../utils/price";

const ROWS = [
  ["comparePrice", (p) => `$${finalPrice(p)}`],
  ["compareBrand", (p) => p.brand || "—"],
  ["compareRating", (p) => `${p.rating} / 5`],
  ["compareStock", (p, t) => `${p.stock} ${t("units")}`],
  ["compareWarranty", (p) => p.warrantyInformation || "—"],
  ["compareShipping", (p) => p.shippingInformation || "—"],
  ["compareReturns", (p) => p.returnPolicy || "—"],
];

export default function Compare() {
  const { items, toggleCompare, clearCompare } = useCompare();
  const { t } = useLanguage();

  if (items.length === 0) {
    return (
      <div className="w-full text-center py-32 mt-20 text-gray-500">
        <p className="mb-4">{t("noProductsToCompare")}</p>
        <Link to="/catalog" className="text-[#FF5C35] font-semibold hover:underline">
          {t("browseProducts")}
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl mx-auto px-4 pt-28 pb-16">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-700">{t("compareProductsTitle")}</h1>
        <button onClick={clearCompare} className="text-sm text-gray-500 hover:text-red-500">
          {t("clearAll")}
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr>
              <th className="w-32" />
              {items.map((p) => (
                <th key={p.id} className="p-4 align-top text-center">
                  <Link to={`/product/${p.id}`}>
                    <img
                      src={p.thumbnail}
                      alt={p.title}
                      className="w-28 h-28 object-contain mx-auto mb-2"
                    />
                    <span className="font-semibold text-gray-800 line-clamp-2">{p.title}</span>
                  </Link>
                  <button
                    onClick={() => toggleCompare(p)}
                    className="mt-2 text-xs text-gray-400 hover:text-red-500"
                  >
                    {t("remove")}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([labelKey, getValue]) => (
              <tr key={labelKey} className="border-t border-gray-100">
                <td className="p-4 font-medium text-gray-600">{t(labelKey)}</td>
                {items.map((p) => (
                  <td key={p.id} className="p-4 text-center text-gray-700">
                    {getValue(p, t)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}