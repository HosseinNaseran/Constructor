import { Link } from "react-router-dom";

export default function EmptyState({ message, actionTo, actionLabel, className = "py-10" }) {
  return (
    <div className={`w-full text-center text-gray-500 ${className}`}>
      <p className={actionTo ? "mb-3" : ""}>{message}</p>
      {actionTo && (
        <Link to={actionTo} className="text-brand font-semibold hover:underline">
          {actionLabel}
        </Link>
      )}
    </div>
  );
}