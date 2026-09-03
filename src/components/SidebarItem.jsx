import { IoIosArrowForward } from "react-icons/io";
import { Link } from "react-router-dom";

export default function SidebarItem({item }) {


    const Icon = item.icon;


    return (
        <li>
            <Link to={item.path} className="flex gap-10 justify-between my-5">
            <Icon className = "text-gray-500 text-lg" />
            <span>{item.label}</span>
             <IoIosArrowForward className="text-gray-500 text-lg " />
            </Link>
        </li>
    )

}