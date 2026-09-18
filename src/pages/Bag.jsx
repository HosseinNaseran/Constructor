import { useState } from "react";
import BagItem from "../components/BagItem";
import { bagItems as initialBagItems } from "../constants";

export default function Bag() {
  const [items, setItems] = useState(initialBagItems);
  const [isOpen, setIsOpen] = useState(true);

  
  const handleQuantityChange = (id, newQuantity) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  
  const handleSizeChange = (id, newSize) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, size: newSize } : item
      )
    );
  };

  
  const handleRemove = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  
  const totalAmount = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="shadow-2xl m-10 p-14 rounded-2xl w-full max-w-5xl">
      
      
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold text-gray-600">Your Bag</h2>
        
        
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-gray-400 hover:text-gray-600 cursor-pointer transition-transform duration-500 ease-in-out"
          style={{ transform: isOpen ? "rotate(0deg)" : "rotate(180deg)" }}
          aria-label="Toggle bag"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 15l7-7 7 7"
            />
          </svg>
        </button>
      </div>

    
      <div
        className={`
          overflow-hidden transition-all duration-500 ease-in-out
          ${isOpen ? "max-h-[2000px] opacity-100 mt-4" : "max-h-0 opacity-0 mt-0"}
        `}
      >
      
        <div className="flex flex-col">
          {items.length === 0 ? (
            <p className="text-center text-gray-400 py-10">
              Your bag is empty.
            </p>
          ) : (
            items.map((item) => (
              <BagItem
                key={item.id}
                item={item}
                onQuantityChange={handleQuantityChange}
                onSizeChange={handleSizeChange}
                onRemove={handleRemove}
              />
            ))
          )}
        </div>

        
        <div className="flex justify-between items-center pt-8">
          <span className="text-gray-600 font-medium">Total Amount</span>
          <span className="text-gray-700 font-semibold text-lg">
            ${totalAmount}
          </span>
        </div>
      </div>
    </div>
  );
}