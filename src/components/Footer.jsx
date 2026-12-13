import { Link } from "react-router-dom";
import { footerItems } from "../constants";
import Brand from "./Brand";
import NewsletterForm from "./NewsletterForm";

export default function Footer() {
  return (
    <footer className="flex flex-col lg:flex-row justify-between p-10 border-t border-gray-300 gap-10">
      <div className="flex flex-col gap-8">
        <Brand />
        <NewsletterForm />
      </div>
      <ul className="grid sm:gap-x-12 gap-y-5 sm:gap-y-3 text-sm sm:grid-cols-2 xl:grid-cols-3 text-gray-500">
        {footerItems.map((item) => (
          <li key={item.id}>
            <Link to={item.path} className="hover:text-blue-600 transition-colors duration-200">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="text-gray-400 flex flex-col gap-5 text-sm">
        <span>© {new Date().getFullYear()} Constructor. All rights reserved.</span>
        <Link to="/info/terms">Terms & Conditions</Link>
        <Link to="/info/privacy">Privacy Policy</Link>
      </div>
    </footer>
  );
}