import { Link } from "react-router-dom";
import BagItem from "../components/BagItem";
import Section from "../components/Section";
import { useCart } from "../context/CartContext";

export default function Bag() {
  const { cartItems, removeFromCart, updateQuantity, totalAmount } = useCart();

  return (
    <div className="w-full flex flex-col items-center mt-24">
      <Section title="Your Bag">
        {cartItems.length === 0 ? (
          <div className="text-center py-10 text-gray-400">
            <p className="mb-4">Your bag is empty.</p>
            <Link to="/catalog" className="text-[#FF5C35] font-semibold hover:underline">
              Continue shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="flex flex-col">
              {cartItems.map((item) => (
                <BagItem
                  key={item.id}
                  item={item}
                  onQuantityChange={updateQuantity}
                  onRemove={removeFromCart}
                />
              ))}
            </div>
            <div className="flex justify-between items-center pt-8">
              <span className="text-gray-600 font-medium">Total Amount</span>
              <span className="text-gray-700 font-semibold text-lg">${totalAmount.toFixed(2)}</span>
            </div>
            <Link
              to="/checkout"
              className="block w-full text-center mt-10 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Proceed to Checkout
            </Link>
          </>
        )}
      </Section>
    </div>
  );
}