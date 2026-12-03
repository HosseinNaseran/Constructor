import "./App.css";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
import ProductsCatalog from "./pages/ProductsCatalog";
import { useState } from "react";
import Account from "./pages/Account/Account";
import Bag from "./pages/Bag";
import AccountLayout from "./layout/AccountLayout";
import Payment from "./pages/Account/Payment";
import Privacy from "./pages/Account/Privacy";
import Addresses from "./pages/Account/Addresses";
import Notifications from "./pages/Account/Notifications";
import { AuthProvider } from "./context/authContext";
import ProtectedRoute from "./components/ProtectedRoute";
import NeumorphicAuthCard from "./pages/login";
import ProductDetail from "./pages/ProductDetail";
import { CartProvider } from "./context/CartContext";
import Support from "./pages/Support";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Account/Order";
import { WishlistProvider } from "./context/WishlistContext";
import Wishlist from "./pages/Account/Wishlist";
import ScrollToTop from "./components/ScrollToTop";
import NotFound from "./pages/NotFound";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const closeMenu = () => {
    if (window.innerWidth < 640) {
      setIsOpen(false);
    }
  };

  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <Navbar onToggle={toggleMenu} />
          <div className="flex w-full">
            <Sidebar isOpen={isOpen} onClose={closeMenu} />
            <div className="flex-1 transition-all justify-center flex duration-300 overflow-hidden">
              <ScrollToTop />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/catalog" element={<ProductsCatalog />} />
                <Route
                  path="/catalog/:category"
                  element={<ProductsCatalog />}
                />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/search/:query" element={<ProductsCatalog />} />
                <Route path="/login" element={<NeumorphicAuthCard />} />
                <Route path="/support" element={<Support />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route element={<ProtectedRoute />}>
                  <Route path="/account" element={<AccountLayout />}>
                    <Route index element={<Account />} />
                    <Route path="orders" element={<Orders />} />
                    <Route path="privacy" element={<Privacy />} />
                    <Route path="addresses" element={<Addresses />} />
                    <Route path="payment" element={<Payment />} />
                    <Route path="notifications" element={<Notifications />} />
                    <Route path="wishlist" element={<Wishlist />} />
                  </Route>
                  <Route path="/Bag" element={<Bag />} />
                </Route>
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
          </div>
          <Footer />
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
