import SidebarItem from "./SidebarItem"
import { sidebarItems, sidebarPromos } from "../constants"
import SidebarPromo from "./SidebarPromo"



export default function Sidebar(){
    return(
        <aside className="w-fit">
            <ul className=" p-4 m-5 rounded-2xl shadow-2xl">
                {sidebarItems.map(item=>(
                        <SidebarItem key={item.id} item={item}/>
                ))}
            </ul>
             <div className=" p-4 mt-6 space-y-3 border-t border-gray-200 pt-4">
            {sidebarPromos.map((promo) => (
              <SidebarPromo key={promo.id} {...promo} />
            ))}
          </div>
        </aside>
    )
}