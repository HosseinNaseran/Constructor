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
import Payment from "./pages/Account/Payment"
import Privacy from "./pages/Account/Privacy"
import Addresses from "./pages/Account/Addresses"
import Notifications from "./pages/Account/Notifications";
import { AuthProvider } from "./context/authContext";
import ProtectedRoute from "./components/ProtectedRoute"
import NeumorphicAuthCard from "./pages/login";
import ProductDetail from "./pages/ProductDetail";
function App() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);
  return (
    <AuthProvider>
      <Navbar onToggle={toggleMenu} />
      <div className="flex w-full">
        <Sidebar isOpen={isOpen} onClose={closeMenu} />
        <div className="flex-1 transition-all justify-center flex duration-300">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ProductSCatalog" element={<ProductsCatalog />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/login" element={<NeumorphicAuthCard/>} />
                <Route element={<ProtectedRoute/>}>

            <Route path="/account" element={<AccountLayout />}>
              <Route index element={<Account />} />
              <Route path="privacy" element={<Privacy />} />
              <Route path="addresses" element={<Addresses />} />
              <Route path="payment" element={<Payment/>} />
              <Route path="notifications" element={<Notifications/>} />
            </Route>

            <Route path="/Bag" element={<Bag />} />
                </Route>
          </Routes>
        </div>
      </div>
      <Footer />
    </AuthProvider>
  );
}

export default App;
