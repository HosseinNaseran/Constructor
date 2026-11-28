import { useEffect } from "react"; 
import SidebarItem from "./SidebarItem";
import { sidebarItems, sidebarPromos } from "../constants";
import SidebarPromo from "./SidebarPromo";

export default function Sidebar({ isOpen, onClose }) {

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto"; 
    };
  }, [isOpen]);

  return (
    <aside
      className={`transition-all duration-300 ease-in-out shrink-0
        ${
          isOpen
            ? "fixed top-[80px] left-0 bottom-0 z-40 w-full bg-white opacity-100 overflow-y-auto overflow-x-hidden overscroll-contain sm:static sm:h-auto sm:w-80 sm:bg-transparent sm:mt-25 sm:z-auto sm:overflow-visible"
            : "w-0 h-0 overflow-hidden opacity-0 pointer-events-none" // 👈 اینجا h-0 و overflow-hidden اضافه شد
        }`}
    >
      <div className="w-full sm:w-fit p-4 sm:p-0 pb-20">
        <ul className="rounded-2xl shadow-2xl bg-white overflow-hidden sm:mb-5">
          {sidebarItems.map((item) => (
            <SidebarItem key={item.id} item={item} onClose={onClose} />
          ))}
        </ul>

        <div className="w-full sm:w-fit mt-6 space-y-3 border-t border-gray-200 pt-4">
          {sidebarPromos.map((promo) => (
            <SidebarPromo key={promo.id} {...promo} />
          ))}
        </div>
      </div>
    </aside>
  );
}