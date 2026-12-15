import Spinner from "./Spinner";

const VARIANTS = {
  none: "",
  primary: "bg-blue-600 hover:bg-blue-700 text-white",
  brand: "bg-brand hover:bg-brand-dark text-white",
  danger: "bg-red-500 hover:bg-red-600 text-white",
  ghost: "bg-gray-200 hover:bg-gray-300 text-gray-700",
};

export default function LoadingButton({
  isLoading,
  loadingText,
  children,
  disabled,
  variant = "none",
  className = "",
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={`flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {isLoading && <Spinner size={16} />}
      <span>{isLoading ? (loadingText ?? children) : children}</span>
    </button>
  );
}