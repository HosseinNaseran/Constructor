import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/authContext";
import { UserAddresses } from "../constants"; 

export default function Checkout() {
  const { cartItems, totalAmount, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(UserAddresses[0]);


  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      
      const newOrder = {
        id: Date.now().toString(),
        date: new Date().toLocaleDateString(),
        items: cartItems,
        total: total,
        address: selectedAddress,
        status: "Processing", 
      };

      const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];
      localStorage.setItem("orders", JSON.stringify([newOrder, ...existingOrders]));

      clearCart();


      setIsProcessing(false);
      navigate("/account/orders");
    }, 2000);
  };

  if (cartItems.length === 0) {
    return <div className="text-center py-20 mt-20">Your cart is empty.</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-5 py-10 mt-20">
      <h1 className="text-3xl font-bold text-gray-800 mb-10">Checkout</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold mb-4">Shipping Address</h2>
            <div className="p-4 border border-orange-200 bg-orange-50 rounded-xl text-sm">
              <p className="font-bold text-gray-800">{selectedAddress.title}</p>
              <p className="text-gray-600 mt-1">{selectedAddress.receiver}</p>
              <p className="text-gray-600">{selectedAddress.address}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold mb-4">Payment Method</h2>
            <label className="flex items-center gap-3 p-4 border border-blue-200 bg-blue-50 rounded-xl cursor-pointer">
              <input type="radio" checked readOnly className="w-4 h-4 accent-blue-600" />
              <span className="font-medium text-gray-800">Online Payment (Simulated Gateway)</span>
            </label>
          </div>
        </div>

        {/* خلاصه سفارش */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-fit">
          <h2 className="text-lg font-bold mb-4">Order Summary</h2>
          <div className="space-y-3 mb-6">
            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-gray-600">{item.quantity}x {item.title}</span>
                <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-200 pt-4 flex justify-between items-center mb-6">
            <span className="font-bold text-gray-800">Total</span>
            <span className="font-bold text-xl text-blue-600">${total.toFixed(2)}</span>
          </div>

          <button
            onClick={handlePayment}
            disabled={isProcessing}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
          >
            {isProcessing ? (
              <>
                <span className="animate-spin border-2 border-white border-t-transparent rounded-full w-5 h-5"></span>
                Processing Payment...
              </>
            ) : (
              "Pay Now"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}