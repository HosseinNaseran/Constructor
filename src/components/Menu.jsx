import { NavLink } from "react-router-dom";

function MenuItem({ item }) {
  const Icon = item.icon;

  return (
    <li>
      <NavLink
        to={item.path}
        end={item.path === "/account"}
        className={({ isActive }) =>
          `flex items-center gap-4 px-4 py-4 cursor-pointer
          border-b border-gray-100 transition-colors duration-200
          ${isActive ? "text-blue-600" : "text-gray-400 hover:text-gray-600"}`
        }
      >
        <Icon size={20} />
        <span className="text-sm font-medium">{item.label}</span>
      </NavLink>
    </li>
  );
}

export default function Menu({ items = [] }) {
  return (
    <aside className="w-70 h-fit bg-white rounded-2xl shadow-lg p-4">
      <div className="flex justify-between items-center px-4 py-3 border-b border-gray-100">
        <h2 className="text-gray-500 font-semibold text-sm">Menu</h2>
        {/* <button className="text-gray-300 hover:text-gray-500 text-xl leading-none">
          ⋯
        </button> */}
      </div>

      <ul className="mt-2">
        {items.map((item) => (
          <MenuItem key={item.id} item={item} />
        ))}
      </ul>
    </aside>
  );
}