import { quantityOptions } from "../constants";

export default function BagItem({ item, onQuantityChange, onRemove }) {

  return (
    <div className="flex items-center gap-6 py-6 border-b border-gray-100">
      
      
      <div className="w-20 h-24 rounded-xl overflow-hidden bg-gray-100 shrink-0 p-2 flex-items-center justify-center">
        <img
          src={item.thumbnail}
          alt={item.title}
          className="w-full h-full object-cover"
        />
      </div>

      
      <div className="flex flex-col gap-2 flex-1">
        <h3 className="text-gray-700 font-medium">{item.title}</h3>

      

        
      </div>

      
      <div className="text-gray-700 font-medium w-16 text-center">
        ${item.price}
      </div>

      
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

      
      <div className="text-gray-700 font-medium w-16 text-center">
        ${(item.price * item.quantity).toFixed(2)}
      </div>

    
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