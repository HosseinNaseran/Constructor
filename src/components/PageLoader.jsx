import Spinner from "./Spinner";

export default function PageLoader({ size = 32, className = "" }) {
  return (
    <div className={`w-full flex justify-center py-20 text-blue-600 ${className}`}>
      <Spinner size={size} />
    </div>
  );
}