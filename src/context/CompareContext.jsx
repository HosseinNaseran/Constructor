import { createContext, useContext, useEffect, useState } from "react";

const CompareContext = createContext();
const MAX_ITEMS = 3;

export function CompareProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("compare")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("compare", JSON.stringify(items));
  }, [items]);

  const isInCompare = (id) => items.some((i) => i.id === id);

  // returns "added" | "removed" | "full"
  const toggleCompare = (product) => {
    if (isInCompare(product.id)) {
      setItems((prev) => prev.filter((i) => i.id !== product.id));
      return "removed";
    }
    if (items.length >= MAX_ITEMS) return "full";
    setItems((prev) => [...prev, product]);
    return "added";
  };

  const clearCompare = () => setItems([]);

  return (
    <CompareContext.Provider value={{ items, isInCompare, toggleCompare, clearCompare, MAX_ITEMS }}>
      {children}
    </CompareContext.Provider>
  );
}

export const useCompare = () => useContext(CompareContext);