export default function NavItem({ label }) {
  return (
    <li className="py-1 px-4 hover:bg-gray-100 cursor-pointer">
      {label}
    </li>
  );
}