import { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { MdPerson, MdShoppingCart } from "react-icons/md";
import { RxMagnifyingGlass } from "react-icons/rx";
import { Link, useNavigate } from "react-router-dom";
import Brand from "./Brand";
import NavItem from "./NavItem";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/authContext";
import { useLanguage } from "../context/LanguageContext";
import { techCategories } from "../constants";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";

const SELLERS = [
  { id: "apple", key: "brandApple", label: "Apple" },
  { id: "samsung", key: "brandSamsung", label: "Samsung" },
  { id: "asus", key: "brandAsus", label: "Asus" },
  { id: "lenovo", key: "brandLenovo", label: "Lenovo" },
  { id: "dell", key: "brandDell", label: "Dell" },
];

function DropdownMenu({ label, children }) {
  return (
    <li className="relative group">
      <span className="flex items-center gap-2 cursor-pointer py-2">
        {label} <IoIosArrowDown className="text-text-muted text-lg" />
      </span>

      <div
        className="absolute start-0 top-full z-50 pt-2 invisible opacity-0 translate-y-2 transition-all duration-300
          group-hover:visible group-hover:opacity-100 group-hover:translate-y-0
          group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0"
      >
        <ul className="liquid-glass shadow-lg p-2 rounded-2xl min-w-[170px] border border-border-main/60">
          {children}
        </ul>
      </div>
    </li>
  );
}

function HamburgerButton({ isOpen, onClick, ariaLabel }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      aria-expanded={isOpen}
      className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 flex items-center justify-center cursor-pointer rounded-lg hover:bg-subtle/80 text-text-main transition-colors"
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className="overflow-visible"
      >
        <line
          x1="4"
          y1="6"
          x2="20"
          y2="6"
          className="origin-center transition-all duration-200 ease-in-out"
          style={{
            transform: isOpen ? "translateY(6px) scaleX(0)" : "translateY(0) scaleX(1)",
            opacity: isOpen ? 0 : 1,
          }}
        />
        <line
          x1="4"
          y1="12"
          x2="20"
          y2="12"
          className="origin-center transition-all duration-150 ease-in-out"
          style={{
            transform: isOpen ? "scaleX(0)" : "scaleX(1)",
            opacity: isOpen ? 0 : 1,
          }}
        />
        <line
          x1="4"
          y1="18"
          x2="20"
          y2="18"
          className="origin-center transition-all duration-200 ease-in-out"
          style={{
            transform: isOpen ? "translateY(-6px) scaleX(0)" : "translateY(0) scaleX(1)",
            opacity: isOpen ? 0 : 1,
          }}
        />
        <line
          x1="5"
          y1="12"
          x2="19"
          y2="12"
          className="origin-center transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: isOpen ? "rotate(45deg) scaleX(1)" : "rotate(0deg) scaleX(0)",
            opacity: isOpen ? 1 : 0,
            transitionDelay: isOpen ? "100ms" : "0ms",
          }}
        />
        <line
          x1="5"
          y1="12"
          x2="19"
          y2="12"
          className="origin-center transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: isOpen ? "rotate(-45deg) scaleX(1)" : "rotate(0deg) scaleX(0)",
            opacity: isOpen ? 1 : 0,
            transitionDelay: isOpen ? "100ms" : "0ms",
          }}
        />
      </svg>
    </button>
  );
}

export default function Navbar({ onToggle, isOpen: externalOpen }) {
  const { cartCount } = useCart();
  const { user } = useAuth();
  const { t, getCategoryLabel } = useLanguage();
  const [searchTerm, setSearchTerm] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [internalOpen, setInternalOpen] = useState(false);
  const navigate = useNavigate();

  const isMenuOpen = externalOpen !== undefined ? externalOpen : internalOpen;

  const handleMenuToggle = () => {
    if (externalOpen === undefined) {
      setInternalOpen((prev) => !prev);
    }
    onToggle?.();
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const term = searchTerm.trim();
    if (!term) return;
    navigate(`/search/${encodeURIComponent(term)}`);
    setSearchTerm("");
    setShowSearch(false);
  };

  return (
    <nav className="fixed top-0 inset-x-0 z-[60] h-20 border-b border-border-main/60 px-2.5 sm:px-4 md:px-8 xl:px-14 flex items-center justify-between gap-1.5 sm:gap-4 text-text-muted font-medium whitespace-nowrap">
      {/* لایه پس‌زمینه شیشه‌ای جدا تا منوهای کشویی و سرچ موبایل بریده نشوند */}
      <div
        aria-hidden="true"
        className="liquid-glass absolute inset-0 -z-10 rounded-none border-0 pointer-events-none"
      />

      <div className="flex items-center gap-1.5 sm:gap-4 shrink-0 min-w-0">
        <HamburgerButton
          isOpen={isMenuOpen}
          onClick={handleMenuToggle}
          ariaLabel={t("menuTitle", "Toggle Menu")}
        />
        <div className="shrink-0">
          <Brand />
        </div>
      </div>

      <ul className="hidden lg:flex items-center gap-6 xl:gap-12">
        <DropdownMenu label={t("category", "Categories")}>
          {techCategories.slice(0, 4).map((cat) => (
            <NavItem
              key={cat.id}
              label={getCategoryLabel(cat.id) || cat.label}
              path={cat.path}
            />
          ))}
        </DropdownMenu>
        <DropdownMenu label={t("brands", "Brands")}>
          {SELLERS.map((s) => (
            <NavItem
              key={s.id}
              label={t(s.key, s.label)}
              path={`/search/${encodeURIComponent(s.label)}`}
            />
          ))}
        </DropdownMenu>
        <li>
          <Link
            to="/sale"
            className="text-brand hover:opacity-80 transition-opacity"
          >
            {t("sale")}
          </Link>
        </li>
        <li>
          <Link
            to="/new-arrivals"
            className="hover:text-brand transition-colors"
          >
            {t("newArrivals")}
          </Link>
        </li>
        <li className="hidden xl:block">
          <Link
            to="/support"
            className="hover:text-brand transition-colors"
          >
            {t("customerService")}
          </Link>
        </li>
      </ul>

      <div className="flex items-center gap-1.5 sm:gap-3.5 md:gap-6 shrink-0">
        <form
          onSubmit={handleSearch}
          className="hidden xl:flex items-center gap-2 px-4 py-1.5 rounded-full bg-subtle/60 border border-border-main/60 focus-within:border-text-muted transition-colors"
        >
          <RxMagnifyingGlass className="text-text-muted text-xl" />
          <input
            type="search"
            placeholder={t("searchPlaceholder")}
            className="outline-0 text-sm w-40 bg-transparent text-text-main"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </form>

        <button
          type="button"
          onClick={() => setShowSearch((s) => !s)}
          aria-label={t("searchPlaceholder", "Search")}
          className="xl:hidden p-1 sm:p-1.5 rounded-lg hover:bg-subtle/80 transition-colors shrink-0 cursor-pointer"
        >
          <RxMagnifyingGlass className="text-lg sm:text-2xl text-text-muted" />
        </button>

        <LanguageToggle />

        <ThemeToggle />

        <Link
          to={user ? "/account" : "/login"}
          aria-label={user ? t("account") : t("login")}
          className="flex items-center gap-2 hover:text-brand transition-colors p-1 sm:p-0 shrink-0"
        >
          <MdPerson className="text-text-muted text-lg sm:text-2xl" />
          <span className="hidden sm:inline">{user ? t("account") : t("login")}</span>
        </Link>

        <Link
          to="/Bag"
          aria-label={t("bag")}
          className="relative flex items-center gap-2 hover:text-brand transition-colors p-1 sm:p-0 shrink-0"
        >
          <MdShoppingCart className="text-text-muted text-lg sm:text-2xl" />
          <span className="hidden sm:inline">{t("bag")}</span>
          {cartCount > 0 && (
            <span className="absolute -top-1 -end-1 sm:-top-2 sm:-end-3 bg-brand text-white text-[10px] font-bold min-w-4 h-4 sm:w-5 sm:h-5 px-1 flex items-center justify-center rounded-full shadow-sm">
              {cartCount}
            </span>
          )}
        </Link>
      </div>

      {showSearch && (
        <form
          onSubmit={handleSearch}
          className="xl:hidden liquid-glass absolute top-full inset-x-0 rounded-none border-x-0 border-t-0 border-b border-border-main/60 px-4 py-3 flex items-center gap-3 shadow-md"
        >
          <RxMagnifyingGlass className="text-text-muted text-xl shrink-0" />
          <input
            autoFocus
            type="search"
            placeholder={t("searchPlaceholder")}
            className="outline-0 text-sm w-full bg-transparent text-text-main"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </form>
      )}
    </nav>
  );
}