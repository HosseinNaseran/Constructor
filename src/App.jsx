import "./App.css";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import  Home  from "./pages/Home";
import { Routes, Route } from 'react-router-dom';
import ProductsCatalog from "./pages/ProductsCatalog";
import { useState } from "react";
import Account from "./pages/Account";
import Bag from "./pages/Bag";
import { Demo } from "./pages/demo";

function App() {
   const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);
  return (
    <>
      <Navbar onToggle={toggleMenu} />
      <div className="flex w-full">
         <Sidebar isOpen={isOpen} onClose={closeMenu}/>
        <div className="flex-1 transition-all justify-center flex duration-300">

        <Routes>
  
          <Route path="/" element={<Home />} />
          <Route path="/ProductSCatalog" element={<ProductsCatalog/>} />
          <Route path="/Account" element={<Account/>} />
          <Route path="/Bag" element={<Bag/>}/>
          {/* <Route path="/demo" element={<Demo/>}/> */}
          {/* <Route path="/login" element={<NeumorphicAuthCard/>} /> */}
        </Routes>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default App;
