import { finalPrice, hasDiscount } from "../utils/price";

const SIZES = {
  md: { main: "text-base", old: "text-xs" },
  lg: { main: "text-2xl md:text-3xl text-text-main", old: "text-lg md:text-xl" },
};

export default function PriceTag({ product, size = "md" }) {
  const s = SIZES[size];
  return (
    <div className="flex items-baseline gap-2">
      <span className={`font-bold ${size === "md" ? "text-brand" : ""} ${s.main}`}>
        ${finalPrice(product)}
      </span>
      {hasDiscount(product) && (
        <span className={`text-text-muted line-through ${s.old}`}>${product.price}</span>
      )}
    </div>
  );
}