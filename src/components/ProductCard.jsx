import { Link } from "react-router-dom";
import { hasDiscount } from "../utils/price";
import PriceTag from "./PriceTag";

export default function ProductCard({ product, className = "" }) {
  return (
    <Link
      to={`/product/${product.id}`}
      className={`liquid-glass group relative h-full p-7 pt-9 flex flex-col items-center justify-between rounded-2xl hover:-translate-y-1 transition-all duration-300 ${className}`}
    >
      {hasDiscount(product) && (
        <span className="absolute top-3 start-3 z-20 bg-brand text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm">
          -{Math.round(product.discountPercentage)}%
        </span>
      )}

      <div className="relative z-10 w-36 h-36 mb-4 flex items-center justify-center shrink-0">
        <img
          src={product.thumbnail}
          alt={product.title}
          width="144"
          height="144"
          loading="lazy"
          className="max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="relative z-10 w-full flex flex-col items-center">
        <span className="font-medium text-sm text-text-main text-center line-clamp-2 min-h-[2.5rem] mb-2">
          {product.title}
        </span>
        <PriceTag product={product} />
      </div>
    </Link>
  );
}