import { Link } from "react-router-dom";
import { footerItems } from "../constants";
import Brand from "./Brand";

export default function Footer() {
  return (
    <footer className="flex flex-col md:flex-row justify-between p-10 border-t border-gray-300 gap-8">
      <Brand />
      <ul className="grid sm:gap-x-20 gap-y-5 sm:gap-y-3  text-sm sm:grid-cols-3 text-gray-500">
        {footerItems.map((item) => (
          <li key={item.id}>
            <Link to={item.path} className="hover:text-blue-600 transition-colors duration-200" >
              <span>{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="text-gray-300 flex flex-col gap-5 text-sm ">
        <span>2026 Company. All Rights Reserved</span>
        <Link to="#">Terms & Conditions</Link>
        <Link to="#">Privacy Policy</Link>
      </div>
    </footer>
  );
}
