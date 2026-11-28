import { NavLink } from "react-router-dom";

function MenuItem({ item }) {
  const Icon = item.icon;

  return (
    <li className="w-full">
      <NavLink
        to={item.path}
        end={item.path === "/account"}
        className={({ isActive }) =>
          `flex flex-col lg:flex-row items-center lg:justify-start gap-2 lg:gap-4 p-3 md:p-4 cursor-pointer rounded-xl lg:rounded-none border lg:border-0 lg:border-b border-gray-100 transition-colors duration-200
          ${isActive ? "bg-blue-50 lg:bg-transparent text-blue-600" : "text-gray-500 hover:bg-gray-50 lg:hover:bg-transparent hover:text-gray-800"}`
        }
      >
        <Icon size={22} className="lg:w-5 lg:h-5" />
        <span className="text-xs lg:text-sm font-medium text-center">{item.label}</span>
      </NavLink>
    </li>
  );
}

export default function Menu({ items = [] }) {
  return (
    <aside className="w-full lg:w-70 h-fit bg-white rounded-2xl shadow-sm lg:shadow-lg p-3 lg:p-4">
      <div className="hidden lg:flex justify-between items-center px-4 py-3 border-b border-gray-100">
        <h2 className="text-gray-500 font-semibold text-sm">Menu</h2>
      </div>

    
      <ul className="grid grid-cols-2 lg:grid-cols-1 lg:mt-2 gap-2 lg:gap-0">
        {items.map((item) => (
          <MenuItem key={item.id} item={item} />
        ))}
      </ul>
    </aside>
  );
}