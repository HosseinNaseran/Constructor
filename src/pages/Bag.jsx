import BagItem from "../components/BagItem";
import { InputFields } from "../constants";
import Section from "../components/Section";
import Input from "../components/Input";
import CheckoutButton from "../components/CheckBtn";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
export default function Bag() {
  const { cartItems, removeFromCart, updateQuantity, updateSize } = useCart();

  const handleQuantityChange = (id, newQuantity) => {
    updateQuantity(id, newQuantity);
  };

  const handleSizeChange = (id, newSize) => {
    updateSize(id, newSize);
  };

  const handleRemove = (id) => {
    removeFromCart(id);
  };

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const OrderField = InputFields.filter((field) => field.ShowInOrder);
  return (
    <div className="w-full flex flex-col items-center mt-15">
      <Section title="Your Bag">
        <div>
          <div className="flex flex-col">
            {cartItems.length === 0 ? (
              <p className="text-center text-gray-400 py-10">
                Your bag is empty.
              </p>
            ) : (
              cartItems.map((item) => (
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
              ${totalAmount.toFixed(2)}
            </span>
          </div>
          <div className="mt-10">
            <Link
              to="/checkout"
              className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </Section>
      <Section title="Profile Customer">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {OrderField.map((field) => (
            <Input
              key={field.id}
              id={field.id}
              label={field.label}
              type={field.type}
              placeholder={field.placeholder}
              disabled={true}
            />
          ))}
        </div>
      </Section>
    </div>
  );
}
