import { createContext, useContext, useState } from "react";



const CartContext = createContext()

export function CartProvider({children}){
    const [cartItems , setCartItems] = useState([])

    const addToCart = (product)=>{
        setCartItems((prevItems)=>{
            const exitingItem = prevItems.find((item)=> item.id === product.id)
            
            if(exitingItem){
                return prevItems.map((item)=>(
                    item.id === product.id ? {...item , quantity:item.quantity +1}:item 
                )
            )
            }

            return[...prevItems , {...product , quantity: 1}]
        })
    } 

      const removeFromCart = (productId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
  };

   const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
   const updateQuantity = (id, newQuantity) => {
  setCartItems((prev) =>
    prev.map((item) =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    )
  );
};

const updateSize = (id, newSize) => {
  setCartItems((prev) =>
    prev.map((item) => (item.id === id ? { ...item, size: newSize } : item))
  );
};

const clearCart = () => {
  setCartItems([]);
};

     return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, cartCount, updateQuantity, updateSize ,clearCart }}>
      {children}
    </CartContext.Provider>
     )
}
export function useCart() {
  return useContext(CartContext);
}