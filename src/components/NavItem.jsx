import { Link } from "react-router-dom";

export default function NavItem({ label, path }) {
  return (
    <li>
      <Link
        to={path}
        className="block py-2 px-4 hover:bg-subtle rounded-lg cursor-pointer text-sm text-text-main transition-colors"
      >
        {label}
      </Link>
    </li>
  );
}