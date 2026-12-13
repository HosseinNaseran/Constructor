import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Section from "../../components/Section";
import Spinner from "../../components/Spinner";
import { useToast } from "../../context/ToastContext";
import { orderService } from "../../services/accountService";

const STATUS_STYLES = {
  Processing: "bg-blue-100 text-blue-700",
  Shipped: "bg-purple-100 text-purple-700",
  Delivered: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-700",
};

export default function Orders() {
  const { notify } = useToast();
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    orderService
      .list()
      .then((data) => !ignore && setOrders(data))
      .catch((err) => !ignore && notify(err.message, "error"))
      .finally(() => !ignore && setIsLoading(false));
    return () => {
      ignore = true;
    };
  }, [notify]);

  return (
    <div className="w-full flex flex-col items-center mt-10">
      <h1 className="text-2xl text-gray-600 font-bold mb-8">My Orders</h1>
      <Section title="Order History">
        {isLoading ? (
          <div className="flex justify-center py-10 text-blue-600">
            <Spinner size={28} />
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-10 text-gray-500">
            <p className="mb-3">You have no orders yet.</p>
            <Link to="/catalog" className="text-[#FF5C35] font-semibold hover:underline">
              Start shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-3">
                  <div>
                    <p className="font-bold text-gray-800">Order #{order.id.slice(0, 6).toUpperCase()}</p>
                    <p className="text-sm text-gray-500">
                      {new Date(order.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full ${
                      STATUS_STYLES[order.status] || "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  {order.order_items.map((item) => (
                    <div key={item.id} className="flex justify-between gap-4 text-sm text-gray-600">
                      <span>
                        {item.quantity}x {item.title}
                      </span>
                      <span className="shrink-0">${(item.unit_price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-gray-400 mb-3">
                  Ship to: {order.address.receiver}, {order.address.city}, {order.address.country}
                </p>

                <div className="flex justify-between items-center pt-3 border-t border-gray-100">
                  <span className="font-bold text-gray-800">Total</span>
                  <span className="font-bold text-blue-600">${Number(order.total).toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </Section>
    </div>
  );
}