import { BsArrowDown } from "react-icons/bs";
import { IoIosArrowDown } from "react-icons/io";
import { MdPerson, MdShoppingCart } from "react-icons/md";
import { RxArrowDown, RxBadge, RxBox, RxCardStack, RxFilter, RxHamburgerMenu, RxIdCard, RxMagnifyingGlass, RxPerson } from "react-icons/rx";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <>
      <nav className="border-b-gray-300 w-full px-15 py-6 flex items-center justify-between text-gray-600 font-medium border-b">
        <div className="flex gap-4 items-center">
          <RxHamburgerMenu className="text-gray-400" />
          <h1 className="text-lg font-bold">Constructor</h1>
        </div>
        <div>
          <ul className="flex gap-12 ml-20">
            <li>
              <ul className="flex items-end gap-4 ">Todays Deals <IoIosArrowDown className="text-gray-400 text-lg" /></ul>
            </li>
            <li>
              <ul className="flex items-end gap-4">Best Sellers <IoIosArrowDown className="text-gray-400 text-lg" /></ul>
            </li>
            <li>Customer Service</li>
            <li>New Releases</li>
          </ul>
        </div>
        <div className="flex gap-7">
          <div className="flex items-center gap-4 mr-10">
            <RxMagnifyingGlass className="text-gray-400 text-xl" />
            <input type="search" placeholder="Search Goods ..." className="outline-0" />
          </div>
          <Link href="" className="flex items-center gap-4">
            <MdPerson className="text-gray-400"/>
            <label>Account</label>
          </Link>
          <a href="" className="flex items-center gap-4">
            <MdShoppingCart className="text-gray-400" />
            <label>
                Bag
            </label>
          </a>
        </div>
      </nav>
    </>
  );
}
