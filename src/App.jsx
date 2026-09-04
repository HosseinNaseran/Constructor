import "./App.css";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Sidebar from "./components/SideBar";
import  Home  from "./pages/Home";
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <>
      <Navbar />
      <div className="flex gap-15">
        <Sidebar/>
        <Routes>
  
          <Route path="/" element={<Home />} />
         
        </Routes>
      </div>
      <Footer />
    </>
  );
}

export default App;
