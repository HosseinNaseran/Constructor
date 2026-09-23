import { IoIosArrowDown } from "react-icons/io";
import { MdPerson, MdShoppingCart } from "react-icons/md";
import { RxHamburgerMenu, RxMagnifyingGlass } from "react-icons/rx";
import { Link } from "react-router-dom";
import Brand from "./Brand";
import NavItem from "./NavItem";


export default function Navbar({onToggle}) {
    const categories = ["Electronics", "Fashion", "Phone", "Laptop"];
    const Sellers = ["Asus", "Hp", "Lenovo", "Apple"];
    
    
   

  return (
    <nav className= "fixed bg-white z-2 border-b-gray-300 w-full px-15 py-6 flex items-center justify-between text-gray-600 font-medium border-b">
      <div className="flex gap-4 items-center">
        
        <button onClick={onToggle}>
        <RxHamburgerMenu className="text-gray-400" />
        </button>
        <Brand />
      </div>
      <div>
        <ul className="flex gap-12 ml-20">
          <li className="relative group ">
            <span className="flex items-end gap-4 cursor-pointer ">
              Todays Deals <IoIosArrowDown className="text-gray-400 text-lg" />
            </span>
            <ul className="absolute z-2 invisible group-hover:visible transition-all duration-300  translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 bg-white shadow-lg p-2 mt-2 rounded min-w-37.5">
             
                  {categories.map((category) => (
                <NavItem key={category} label={category} />
  ))}
            </ul>
          </li>
          <li className="relative group ">
            <span className="flex items-end gap-4 cursor-pointer ">
              Best Sellers <IoIosArrowDown className="text-gray-400 text-lg " />
            </span>
            <ul
              className="absolute z-2 invisible group-hover:visible transition-all duration-300  translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 bg-white shadow-lg p-2 mt-2 rounded min-w-37.5">
              {Sellers.map((seller) => (
                <NavItem key={seller} label={seller} />
  ))}
            </ul>
          </li>
          <li>Customer Service</li>
          <li>New Releases</li>
        </ul>
      </div>
      <div className="flex gap-7">
        <div className="flex items-center gap-4 mr-10">
          <RxMagnifyingGlass className="text-gray-400 text-xl" />
          <input
            type="search"
            placeholder="Search Goods ..."
            className="outline-0"
          />
        </div>
        <Link to="/account" className="flex items-center gap-4">
          <MdPerson className="text-gray-400" />
          <span>Account</span>
        </Link>
        <Link to="/Bag" className="flex items-center gap-4">
          <MdShoppingCart className="text-gray-400" />
          <span>Bag</span>
        </Link>
      </div>
    </nav>
  );
}
