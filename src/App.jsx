import "./App.css";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Sidebar from "./components/SideBar";
import  Home  from "./pages/Home";
import { Routes, Route } from 'react-router-dom';
import ProductsCatalog from "./pages/ProductsCatalog";
import { useState } from "react";
import Account from "./pages/Account";
import NeumorphicAuthCard from "./pages/login";

function App() {
   const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);
  return (
    <>
      <Navbar onToggle={toggleMenu} />
      <div className="flex justify-center">
        {isOpen ? <Sidebar isOpen={isOpen} onClose={closeMenu}/> : "" }
       
        <Routes>
  
          <Route path="/" element={<Home />} />
          <Route path="/ProductSCatalog" element={<ProductsCatalog/>} />
          <Route path="/Account" element={<Account/>} />
          {/* <Route path="/login" element={<NeumorphicAuthCard/>} /> */}
        </Routes>
      </div>
      <Footer />
    </>
  );
}

export default App;
