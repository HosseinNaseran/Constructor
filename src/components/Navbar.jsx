import { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { MdPerson, MdShoppingCart } from "react-icons/md";
import { RxHamburgerMenu, RxMagnifyingGlass } from "react-icons/rx";
import { Link, useNavigate } from "react-router-dom";
import Brand from "./Brand";
import NavItem from "./NavItem";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/authContext";
import { techCategories } from "../constants";

const SELLERS = ["Apple", "Samsung", "Asus", "Lenovo", "Dell"];

function DropdownMenu({ label, children }) {
  return (
    <li className="relative group">
      <span className="flex items-center gap-2 cursor-pointer py-2">
        {label} <IoIosArrowDown className="text-gray-400 text-lg" />
      </span>

      <div
        className="absolute left-0 top-full z-50 pt-2 invisible opacity-0 translate-y-2 transition-all duration-300
          group-hover:visible group-hover:opacity-100 group-hover:translate-y-0
          group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0"
      >
        <ul className="bg-white shadow-lg p-2 rounded min-w-[150px]">
          {children}
        </ul>
      </div>
    </li>
  );
}

export default function Navbar({ onToggle }) {
  const { cartCount } = useCart();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const term = searchTerm.trim();
    if (!term) return;
    navigate(`/search/${encodeURIComponent(term)}`);
    setSearchTerm("");
    setShowSearch(false);
  };

  return (
    <nav className="fixed top-0 inset-x-0 z-[60] h-20 bg-white border-b border-gray-300 px-4 md:px-8 xl:px-14 flex items-center justify-between gap-4 text-gray-600 font-medium whitespace-nowrap">
      <div className="flex items-center gap-4 shrink-0">
        <button onClick={onToggle} aria-label="Toggle Menu">
          <RxHamburgerMenu className="text-gray-400 text-2xl" />
        </button>
        <Brand />
      </div>

      <ul className="hidden lg:flex items-center gap-6 xl:gap-12">
        <DropdownMenu label="Categories">
          {techCategories.slice(0, 4).map((cat) => (
            <NavItem key={cat.id} label={cat.label} path={cat.path} />
          ))}
        </DropdownMenu>
        <DropdownMenu label="Brands">
          {SELLERS.map((s) => (
            <NavItem key={s} label={s} path={`/search/${s}`} />
          ))}
        </DropdownMenu>
        <li>
          <Link
            to="/sale"
            className="text-[#FF5C35] hover:opacity-80 transition-opacity"
          >
            Sale
          </Link>
        </li>
        <li>
          <Link
            to="/new-arrivals"
            className="hover:text-[#FF5C35] transition-colors"
          >
            New Arrivals
          </Link>
        </li>
        <li className="hidden xl:block">
          <Link
            to="/support"
            className="hover:text-[#FF5C35] transition-colors"
          >
            Customer Service
          </Link>
        </li>
      </ul>

      <div className="flex items-center gap-4 md:gap-6 shrink-0">
        <form
          onSubmit={handleSearch}
          className="hidden xl:flex items-center gap-2 px-4 py-1.5 border border-gray-200 rounded-full focus-within:border-gray-400 transition-colors"
        >
          <RxMagnifyingGlass className="text-gray-400 text-xl" />
          <input
            type="search"
            placeholder="Search goods..."
            className="outline-0 text-sm w-40"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </form>

        <button
          onClick={() => setShowSearch((s) => !s)}
          aria-label="Search"
          className="xl:hidden"
        >
          <RxMagnifyingGlass className="text-2xl text-gray-500" />
        </button>

        <Link
          to={user ? "/account" : "/login"}
          aria-label={user ? "Account" : "Login"}
          className="flex items-center gap-2 hover:text-[#FF5C35] transition-colors"
        >
          <MdPerson className="text-gray-400 text-2xl" />
          <span className="hidden sm:inline">{user ? "Account" : "Login"}</span>
        </Link>

        <Link
          to="/Bag"
          aria-label="Bag"
          className="relative flex items-center gap-2 hover:text-[#FF5C35] transition-colors"
        >
          <MdShoppingCart className="text-gray-400 text-2xl" />
          <span className="hidden sm:inline">Bag</span>
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-3 sm:-right-4 bg-[#FF5C35] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-sm">
              {cartCount}
            </span>
          )}
        </Link>
      </div>

      {showSearch && (
        <form
          onSubmit={handleSearch}
          className="xl:hidden absolute top-full inset-x-0 bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3 shadow-md"
        >
          <RxMagnifyingGlass className="text-gray-400 text-xl shrink-0" />
          <input
            autoFocus
            type="search"
            placeholder="Search goods..."
            className="outline-0 text-sm w-full"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </form>
      )}
    </nav>
  );
}
