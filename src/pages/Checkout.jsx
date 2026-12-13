import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/authContext";
import { useToast } from "../context/ToastContext";
import { supabase } from "../services/supabaseClient";
import { addressService, orderService } from "../services/accountService";
import Input from "../components/Input";
import LoadingButton from "../components/LoadingButton";
import Spinner from "../components/Spinner";

export default function Checkout() {
  const { cartItems, totalAmount, clearCart } = useCart();
  const { user } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();

  const [addresses, setAddresses] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [contact, setContact] = useState({ name: "", phone: "" });
  const [isLoading, setIsLoading] = useState(true);
  const [isPlacing, setIsPlacing] = useState(false);

  useEffect(() => {
    let ignore = false;
    (async () => {
      try {
        const [list, { data: profile }] = await Promise.all([
          addressService.list(),
          supabase.from("profiles").select("first_name,last_name,phone").eq("id", user.id).maybeSingle(),
        ]);
        if (ignore) return;
        setAddresses(list);
        setSelectedId((list.find((a) => a.isDefault) || list[0])?.id ?? null);
        setContact({
          name: [profile?.first_name, profile?.last_name].filter(Boolean).join(" "),
          phone: profile?.phone || "",
        });
      } catch (err) {
        if (!ignore) notify(err.message, "error");
      } finally {
        if (!ignore) setIsLoading(false);
      }
    })();
    return () => {
      ignore = true;
    };
  }, [user.id, notify]);

  const handlePlaceOrder = async () => {
    const address = addresses.find((a) => a.id === selectedId);
    if (!address) return notify("Please select a shipping address.", "error");
    if (!contact.name.trim() || !contact.phone.trim())
      return notify("Please enter your name and phone number.", "error");

    setIsPlacing(true);
    try {
      await orderService.placeOrder({
        address,
        contact: { name: contact.name.trim(), phone: contact.phone.trim(), email: user.email },
      });
      clearCart();
      notify("Order placed successfully!");
      navigate("/account/orders");
    } catch (err) {
      notify(err.message, "error");
    } finally {
      setIsPlacing(false);
    }
  };

  if (isLoading) {
    return (
      <div className="w-full flex justify-center py-32 text-blue-600">
        <Spinner size={32} />
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="w-full text-center py-32 mt-20 text-gray-500">
        <p className="mb-4">Your bag is empty.</p>
        <Link to="/catalog" className="text-[#FF5C35] font-semibold hover:underline">
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-5 py-10 mt-20">
      <h1 className="text-3xl font-bold text-gray-800 mb-10">Checkout</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
            <h2 className="text-lg font-bold">Contact</h2>
            <Input
              id="contact_name"
              label="Full name"
              type="text"
              value={contact.name}
              onChange={(e) => setContact((c) => ({ ...c, name: e.target.value }))}
            />
            <Input
              id="contact_phone"
              label="Phone"
              type="tel"
              placeholder="+1 000 000"
              value={contact.phone}
              onChange={(e) => setContact((c) => ({ ...c, phone: e.target.value }))}
            />
            <p className="text-xs text-gray-400">Order updates will be sent to {user.email}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">Shipping Address</h2>
              <Link to="/account/addresses" className="text-sm text-blue-600 hover:underline">
                {addresses.length ? "Manage" : "Add address"}
              </Link>
            </div>
            {addresses.length === 0 ? (
              <p className="text-sm text-gray-500">You have no saved address yet.</p>
            ) : (
              <div className="space-y-3">
                {addresses.map((a) => (
                  <label
                    key={a.id}
                    className={`flex gap-3 p-4 border rounded-xl cursor-pointer text-sm ${
                      selectedId === a.id ? "border-orange-300 bg-orange-50" : "border-gray-200"
                    }`}
                  >
                    <input
                      type="radio"
                      name="address"
                      checked={selectedId === a.id}
                      onChange={() => setSelectedId(a.id)}
                      className="mt-1 accent-orange-500"
                    />
                    <span>
                      <span className="block font-bold text-gray-800">{a.title}</span>
                      <span className="block text-gray-600">{a.receiver}</span>
                      <span className="block text-gray-600 whitespace-pre-line">{a.address}</span>
                      <span className="block text-gray-600">
                        {[a.city, a.state, a.postalCode].filter(Boolean).join(", ")}, {a.country}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold mb-4">Payment Method</h2>
            <div className="flex items-center gap-3 p-4 border border-blue-200 bg-blue-50 rounded-xl">
              <input type="radio" checked readOnly className="w-4 h-4 accent-blue-600" />
              <span className="font-medium text-gray-800">Pay on delivery</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-fit">
          <h2 className="text-lg font-bold mb-4">Order Summary</h2>
          <div className="space-y-3 mb-6">
            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between gap-4 text-sm">
                <span className="text-gray-600">
                  {item.quantity}x {item.title}
                </span>
                <span className="font-medium shrink-0">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-200 pt-4 flex justify-between items-center mb-6">
            <span className="font-bold text-gray-800">Total</span>
            <span className="font-bold text-xl text-blue-600">${totalAmount.toFixed(2)}</span>
          </div>
          <LoadingButton
            onClick={handlePlaceOrder}
            isLoading={isPlacing}
            loadingText="Placing order..."
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg cursor-pointer"
          >
            Place Order
          </LoadingButton>
        </div>
      </div>
    </div>
  );
}