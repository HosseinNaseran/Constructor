import { IoIosArrowDown } from "react-icons/io";
import { MdPerson, MdShoppingCart } from "react-icons/md";
import { RxHamburgerMenu, RxMagnifyingGlass } from "react-icons/rx";
import { Link, useNavigate } from "react-router-dom";
import Brand from "./Brand";
import NavItem from "./NavItem";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/authContext"; 
import { techCategories } from "../constants";
import { useState } from "react";

export default function Navbar({ onToggle }) {
const Sellers = ["Apple", "Samsung", "Asus", "Lenovo", "Dell"];  
  const { cartCount } = useCart();
  const { user } = useAuth(); 

  const [searchTerm , setSearchTerm] = useState()
  const navigate = useNavigate()

  const handleSearch = (e)=>{
    e.preventDefault()
    if(searchTerm.trim() !== ""){
      navigate(`/search/${searchTerm.trim()}`)
      setSearchTerm("")
    }
  }
  return (

    <nav className="fixed bg-white z-[60] border-b-gray-300 w-full px-4 md:px-14 py-6 flex items-center justify-between text-gray-600 font-medium border-b">
      <div className="flex gap-4 items-center">
        <button onClick={onToggle} aria-label="Toggle Menu">
          <RxHamburgerMenu className="text-gray-400 text-2xl" />
        </button>
        <Brand />
      </div>
      
      <div className="hidden lg:block">
        <ul className="flex gap-12 ml-20">
          <li className="relative group">
            <span className="flex items-end gap-4 cursor-pointer">
              Todays Deals <IoIosArrowDown className="text-gray-400 text-lg" />
            </span>

            <ul className="absolute z-50 invisible group-hover:visible transition-all duration-300 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 bg-white shadow-lg p-2 mt-2 rounded min-w-[150px]">
              {techCategories.slice(0,4).map((cat) => (
                
                <NavItem key={cat.id} label={cat.label} path={cat.path} />
                
              ))}
            </ul>
          </li>
          <li className="relative group">
            <span className="flex items-end gap-4 cursor-pointer">
              Best Sellers <IoIosArrowDown className="text-gray-400 text-lg" />
            </span>
            <ul className="absolute z-50 invisible group-hover:visible transition-all duration-300 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 bg-white shadow-lg p-2 mt-2 rounded min-w-[150px]">
              {Sellers.map((seller) => (
                <NavItem key={seller} label={seller} path={`/search/${seller}`} />
              ))}
            </ul>
          </li>
        <Link to="/support" className="cursor-pointer hover:text-[#FF5C35] transition-colors">Customer Service</Link>
          <Link to="/catalog" className="cursor-pointer hover:text-[#FF5C35] transition-colors">New Releases</Link>
        </ul>
      </div>

      <div className="flex gap-7 items-center">
        
        <form onSubmit={handleSearch} className="hidden md:flex  items-center gap-4 mr-6 px-4 py-1.5 focus-within:border-gray-400 transition-colors">
          <RxMagnifyingGlass className="text-gray-400 text-xl" />
          <input
            type="search"
            placeholder="Search Goods ..."
            className="outline-0 text-sm w-24 lg:w-40"
            value={searchTerm}
            onChange={(e)=>setSearchTerm(e.target.value)}
          />
        </form>

        
        <Link to={user ? "/account" : "/login"} className="flex items-center gap-2 hover:text-[#FF5C35] transition-colors">
          <MdPerson className="text-gray-400 text-xl" />
          <span>{user ? "Account" : "Login"}</span>
        </Link>

        <Link to="/Bag" className="relative flex items-center gap-2 hover:text-[#FF5C35] transition-colors">
          <MdShoppingCart className="text-gray-400 text-xl" />
          <span>Bag</span>
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-3 bg-[#FF5C35] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-sm">
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}