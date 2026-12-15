import { Link } from "react-router-dom";
import { hasDiscount } from "../utils/price";
import PriceTag from "./PriceTag";

export default function ProductCard({ product, className = "" }) {
  return (
    <Link
      to={`/product/${product.id}`}
      className={`relative p-8 flex flex-col items-center shadow-sm border border-border-main rounded-2xl bg-card hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${className}`}
    >
      {hasDiscount(product) && (
        <span className="absolute top-3 left-3 bg-brand text-white text-[11px] font-bold px-2 py-1 rounded-full">
          -{Math.round(product.discountPercentage)}%
        </span>
      )}
      <div className="w-36 h-36 mb-4 flex items-center justify-center">
        <img
          src={product.thumbnail}
          alt={product.title}
          width="144"
          height="144"
          loading="lazy"
          className="max-w-full max-h-full object-contain"
        />
      </div>
      <span className="font-medium text-sm text-text-main text-center line-clamp-2 h-10 mb-2">
        {product.title}
      </span>
      <PriceTag product={product} />
    </Link>
  );
}