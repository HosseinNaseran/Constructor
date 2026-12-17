import { quantityOptions } from "../constants";
import { useLanguage } from "../context/LanguageContext";

export default function BagItem({ item, onQuantityChange, onRemove }) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 py-6 border-b border-gray-100">
      <div className="w-24 h-28 rounded-xl overflow-hidden bg-gray-50 shrink-0 p-2 flex items-center justify-center">
        <img src={item.thumbnail} alt={item.title} className="w-full h-full object-contain" />
      </div>

      <div className="flex flex-col gap-2 flex-1 text-center sm:text-start w-full">
        <h3 className="text-gray-700 font-medium line-clamp-2">{item.title}</h3>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto">
        <div className="text-gray-700 font-medium text-center">${item.price}</div>

        <div className="border border-gray-300 rounded-full px-2 py-1 w-16 sm:w-20 flex justify-center">
          <select
            value={item.quantity}
            onChange={(e) => onQuantityChange(item.id, Number(e.target.value))}
            className="outline-0 bg-transparent text-gray-700 cursor-pointer w-full text-center text-sm"
          >
            {quantityOptions.map((qty) => (
              <option key={qty} value={qty}>
                {qty}
              </option>
            ))}
          </select>
        </div>

        <div className="text-gray-700 font-medium text-center w-16">
          ${(item.price * item.quantity).toFixed(2)}
        </div>

        <button
          onClick={() => onRemove(item.id)}
          className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer text-xl px-2"
          aria-label={t("removeItemAria")}
        >
          ✕
        </button>
      </div>
    </div>
  );
}