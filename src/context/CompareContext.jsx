import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const CompareContext = createContext();
const MAX_ITEMS = 3;

export function CompareProvider({ children }) {
  const [items, setItems] = useLocalStorage("compare", []);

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