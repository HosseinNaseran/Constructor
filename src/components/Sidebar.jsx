import SidebarItem from "./SidebarItem";
import { sidebarItems, sidebarPromos } from "../constants";
import SidebarPromo from "./SidebarPromo";

export default function Sidebar({ isOpen}) {
  return (
    <aside
      className={` mt-25 overflow-hidden
        transition-all duration-300 ease-in-out shrink-0
        ${isOpen ? "w-80 opacity-100" : "w-0 opacity-0"}`}
    >
      
      <div className="w-fit">
        

        <ul className="p-4 m-5 rounded-2xl shadow-2xl">
          {sidebarItems.map((item) => (
            <SidebarItem key={item.id} item={item} />
          ))}
        </ul>


        <div className="w-fit p-3 mt-6 space-y-3 border-t border-gray-200 pt-4">
          {sidebarPromos.map((promo) => (
            <SidebarPromo key={promo.id} {...promo} />
          ))}
        </div>
      </div>
    </aside>
  );
}