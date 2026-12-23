import { lazy, Suspense, useState } from "react";
import { Routes, Route } from "react-router-dom";
import "./index.css";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ScrollToTop from "./components/ScrollToTop";
import ProtectedRoute from "./components/ProtectedRoute";
import PageLoader from "./components/PageLoader";
import { AuthProvider } from "./context/authContext";
import { ToastProvider } from "./context/ToastContext";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { CompareProvider } from "./context/CompareContext";


const Home = lazy(() => import("./pages/Home"));
const ProductsCatalog = lazy(() => import("./pages/ProductsCatalog"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const Compare = lazy(() => import("./pages/Compare"));
const Support = lazy(() => import("./pages/Support"));
const InfoPage = lazy(() => import("./pages/InfoPage"));
const NeumorphicAuthCard = lazy(() => import("./pages/login"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const AccountLayout = lazy(() => import("./layout/AccountLayout"));
const Account = lazy(() => import("./pages/Account/Account"));
const Orders = lazy(() => import("./pages/Account/Order"));
const Privacy = lazy(() => import("./pages/Account/Privacy"));
const Addresses = lazy(() => import("./pages/Account/Addresses"));
const Notifications = lazy(() => import("./pages/Account/Notifications"));
const Wishlist = lazy(() => import("./pages/Account/Wishlist"));
const Bag = lazy(() => import("./pages/Bag"));
const Checkout = lazy(() => import("./pages/Checkout"));
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen((o) => !o);
  const closeMenu = () => {
    if (window.innerWidth < 640) setIsOpen(false);
  };

  return (
    <AuthProvider>
      <ToastProvider>
        <CartProvider>
          <WishlistProvider>
            <CompareProvider>
              <Navbar onToggle={toggleMenu} />
              <div className="flex w-full min-h-dvh">
                <Sidebar isOpen={isOpen} onClose={closeMenu} />
                <div className="flex-1 transition-all justify-center flex duration-300 overflow-hidden">
                  <ScrollToTop />
                  <Suspense fallback={<PageLoader className="py-32" />}>
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/catalog" element={<ProductsCatalog />} />
                      <Route path="/catalog/:category" element={<ProductsCatalog />} />
                      <Route path="/sale" element={<ProductsCatalog mode="sale" />} />
                      <Route path="/new-arrivals" element={<ProductsCatalog mode="new" />} />
                      <Route path="/search/:query" element={<ProductsCatalog />} />
                      <Route path="/product/:id" element={<ProductDetail />} />
                      <Route path="/compare" element={<Compare />} />
                      <Route path="/support" element={<Support />} />
                      <Route path="/info/:slug" element={<InfoPage />} />
                      <Route path="/login" element={<NeumorphicAuthCard />} />
                      <Route path="/reset-password" element={<ResetPassword />} />

                      <Route element={<ProtectedRoute />}>
                        <Route path="/account" element={<AccountLayout />}>
                          <Route index element={<Account />} />
                          <Route path="orders" element={<Orders />} />
                          <Route path="privacy" element={<Privacy />} />
                          <Route path="addresses" element={<Addresses />} />
                          <Route path="notifications" element={<Notifications />} />
                          <Route path="wishlist" element={<Wishlist />} />
                        </Route>
                        <Route path="/checkout" element={<Checkout />} />
                        <Route path="/bag" element={<Bag />} />
                      </Route>

                      <Route path="*" element={<NotFound />} />
                    </Routes>
                  </Suspense>
                </div>
              </div>
              <Footer />
            </CompareProvider>
          </WishlistProvider>
        </CartProvider>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;