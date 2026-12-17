import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./authContext";
import { useToast } from "./ToastContext";
import { supabase } from "../services/supabaseClient";
import { quantityOptions } from "../constants";
import { finalPrice } from "../utils/price";

const CartContext = createContext();
const GUEST_KEY = "cart_guest";
const MAX_QTY = quantityOptions[quantityOptions.length - 1];

const readGuest = () => {
  try {
    return JSON.parse(localStorage.getItem(GUEST_KEY)) || [];
  } catch {
    return [];
  }
};

const snapshot = (i) => ({
  title: i.title,
  thumbnail: i.thumbnail,
  brand: i.brand,
  category: i.category,
  price: i.price,
  originalPrice: i.originalPrice,
});
const fromRow = (r) => ({ ...r.product, id: r.product_id, quantity: r.quantity });
const toRow = (userId, i) => ({
  user_id: userId,
  product_id: i.id,
  quantity: i.quantity,
  product: snapshot(i),
});

export function CartProvider({ children }) {
  const { user } = useAuth();
  const { notify } = useToast();
  const userId = user?.id;
  const [cartItems, setCartItems] = useState(readGuest);

  // لود سبد: مهمان ← localStorage ، کاربر ← دیتابیس (+ ادغام سبد مهمان)
  useEffect(() => {
    if (!userId) {
      // switching to the guest cart (logout) must re-read it from localStorage
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCartItems(readGuest());
      return;
    }
    let ignore = false;
    (async () => {
      const guest = readGuest();
      if (guest.length) {
        const { data: existing } = await supabase
          .from("cart_items")
          .select("product_id, quantity")
          .eq("user_id", userId);
        const qty = new Map((existing || []).map((r) => [r.product_id, r.quantity]));
        const rows = guest.map((i) =>
          toRow(userId, { ...i, quantity: Math.min((qty.get(i.id) || 0) + i.quantity, MAX_QTY) })
        );
        await supabase.from("cart_items").upsert(rows, { onConflict: "user_id,product_id" });
        localStorage.removeItem(GUEST_KEY);
      }
      const { data, error } = await supabase
        .from("cart_items")
        .select("*")
        .eq("user_id", userId)
        .order("created_at");
      if (ignore) return;
      if (error) notify("Could not load your bag.", "error");
      else setCartItems(data.map(fromRow));
    })();
    return () => {
      ignore = true;
    };
  }, [userId, notify]);

  
  const apply = async (next, dbOp) => {
    const prev = cartItems;
    setCartItems(next);
    if (!userId) {
      localStorage.setItem(GUEST_KEY, JSON.stringify(next));
      return true;
    }
    const { error } = await dbOp();
    if (error) {
      setCartItems(prev);
      notify("Could not update your bag. Please try again.", "error");
      return false;
    }
    return true;
  };

  const addToCart = async (product) => {
    const existing = cartItems.find((i) => i.id === product.id);
    if (existing && existing.quantity >= MAX_QTY) {
      notify(`You can order up to ${MAX_QTY} of each item.`, "error");
      return false;
    }
    const item = existing
      ? { ...existing, quantity: existing.quantity + 1 }
      : {
          id: product.id,
          title: product.title,
          thumbnail: product.thumbnail,
          brand: product.brand,
          category: product.category,
          originalPrice: product.price,
          price: finalPrice(product),
          quantity: 1,
        };
    const next = existing
      ? cartItems.map((i) => (i.id === item.id ? item : i))
      : [...cartItems, item];
    return apply(next, () =>
      supabase.from("cart_items").upsert(toRow(userId, item), { onConflict: "user_id,product_id" })
    );
  };

  const updateQuantity = (id, quantity) => {
    const q = Math.min(Math.max(quantity, 1), MAX_QTY);
    const item = cartItems.find((i) => i.id === id);
    if (!item) return;
    const updated = { ...item, quantity: q };
    return apply(
      cartItems.map((i) => (i.id === id ? updated : i)),
      () => supabase.from("cart_items").upsert(toRow(userId, updated), { onConflict: "user_id,product_id" })
    );
  };

  const removeFromCart = (id) =>
    apply(
      cartItems.filter((i) => i.id !== id),
      () => supabase.from("cart_items").delete().eq("user_id", userId).eq("product_id", id)
    );

  
  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem(GUEST_KEY);
  };

  const cartCount = cartItems.reduce((n, i) => n + i.quantity, 0);
  const totalAmount = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, totalAmount }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);