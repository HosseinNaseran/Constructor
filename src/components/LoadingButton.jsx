import Spinner from "./Spinner";

export default function LoadingButton({
  isLoading,
  loadingText,
  children,
  disabled,
  className = "",
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={`flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
      {...props}
    >
      {isLoading && <Spinner size={16} />}
      <span>{isLoading ? (loadingText ?? children) : children}</span>
    </button>
  );
}