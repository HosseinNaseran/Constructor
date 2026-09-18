import { sizeOptions, quantityOptions } from "../constants";

export default function BagItem({ item, onQuantityChange, onSizeChange, onRemove }) {
  return (
    <div className="flex items-center gap-6 py-6 border-b border-gray-100">
      
      {/* تصویر محصول */}
      <div className="w-20 h-24 rounded-xl overflow-hidden bg-gray-100 shrink-0">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* نام و سایز */}
      <div className="flex flex-col gap-2 flex-1">
        <h3 className="text-gray-700 font-medium">{item.name}</h3>
        <select
          value={item.size}
          onChange={(e) => onSizeChange(item.id, e.target.value)}
          className="text-sm text-gray-400 outline-0 bg-transparent cursor-pointer w-fit"
        >
          {sizeOptions.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </div>

      {/* قیمت واحد */}
      <div className="text-gray-700 font-medium w-16 text-center">
        ${item.price}
      </div>

      {/* تعداد (Quantity) */}
      <div className="border border-gray-300 rounded-full px-4 py-1.5 w-20 flex justify-center">
        <select
          value={item.quantity}
          onChange={(e) => onQuantityChange(item.id, Number(e.target.value))}
          className="outline-0 bg-transparent text-gray-700 cursor-pointer w-full text-center"
        >
          {quantityOptions.map((qty) => (
            <option key={qty} value={qty}>
              {qty}
            </option>
          ))}
        </select>
      </div>

      {/* قیمت کل */}
      <div className="text-gray-700 font-medium w-16 text-center">
        ${item.price * item.quantity}
      </div>

      {/* دکمه حذف */}
      <button
        onClick={() => onRemove(item.id)}
        className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer text-xl"
        aria-label="Remove item"
      >
        ✕
      </button>
    </div>
  );
}