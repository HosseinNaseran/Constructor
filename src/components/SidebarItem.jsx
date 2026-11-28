import { IoIosArrowForward } from "react-icons/io";
import { Link } from "react-router-dom";

export default function SidebarItem({ item, onClose }) {
  const Icon = item.icon;

  return (
    <li>
      <Link 
        to={item.path} 
        onClick={onClose} 
        className="flex justify-between items-center my-5 px-4 py-1 hover:text-[#FF5C35] transition-colors"
      >
        <Icon className="text-gray-500 text-lg" />
        <span className="font-medium">{item.label}</span>
        <IoIosArrowForward className="text-gray-500 text-lg" />
      </Link>
    </li>
  );
}