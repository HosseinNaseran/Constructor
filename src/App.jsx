import "./App.css";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Sidebar from "./components/SideBar";
import { Home } from "./pages/Home";

function App() {
  return (
    <>
      <Navbar />
      <div className="flex gap-15">

      <Sidebar />
      <Home />
      </div>
      <Footer />
    </>
  );
}

export default App;
