import { Link } from "react-router-dom";
import { footerItems } from "../constants";
import Brand from "./Brand";

export default function Footer() {
  return (
    <footer className="flex justify-between p-10 border-t border-gray-300">
      <Brand />
      <ul className="grid gap-x-20 gap-y-3 text-sm grid-cols-3 text-gray-500">
        {footerItems.map((item) => (
          <li key={item.id}>
            <Link>
              <span>{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="text-gray-300 flex flex-col gap-5 text-sm ">
        <span>2026 Company. All Rights Reversed</span>
        <Link >Terms & Conditions</Link>
        <Link>Privacy Policy</Link>
      </div>
    </footer>
  );
}
