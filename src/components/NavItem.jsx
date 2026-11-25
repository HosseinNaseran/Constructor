import { Link } from "react-router-dom";

export default function NavItem({ label, path }) {
  return (
    <li>
      <Link to={path} className="block py-2 px-4 hover:bg-gray-100 rounded-lg cursor-pointer text-sm text-gray-700">
        {label}
      </Link>
    </li>
  );
}