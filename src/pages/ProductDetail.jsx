import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  FiHeart,
  FiMessageSquare,
  FiRotateCcw,
  FiSliders,
  FiTrendingDown,
  FiTruck,
} from "react-icons/fi";
import { FaHeart, FaStar } from "react-icons/fa";
import { getProductById } from "../api/product";
import ProductGallery from "../components/ProductGallery";
import Accordion from "../components/Accordion";
import Spinner from "../components/Spinner";
import Modal from "../components/Modal";
import LoadingButton from "../components/LoadingButton";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useCompare } from "../context/CompareContext";
import { useAuth } from "../context/authContext";
import { useToast } from "../context/ToastContext";
import { shopService } from "../services/shopService";
import { finalPrice, hasDiscount } from "../utils/price";
import ProductQA from "../components/ProductQA";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { notify } = useToast();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { items: compareItems, isInCompare, toggleCompare } = useCompare();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const [alertOpen, setAlertOpen] = useState(false);
  const [targetPrice, setTargetPrice] = useState("");
  const [isSavingAlert, setIsSavingAlert] = useState(false);

  useEffect(() => {
    let ignore = false;
    (async () => {
      setIsLoading(true);
      setError("");
      const data = await getProductById(id);
      if (ignore) return;
      if (data) setProduct(data);
      else setError("Product not found");
      setIsLoading(false);
    })();
    return () => {
      ignore = true;
    };
  }, [id]);

  if (isLoading) {
    return (
      <div className="flex justify-center py-20 text-blue-600 w-full">
        <Spinner size={32} />
      </div>
    );
  }
  if (error)
    return <p className="text-center py-20 text-red-500 w-full">{error}</p>;
  if (!product) return null;

  const price = finalPrice(product);
  const inStock = product.stock > 0;

  const handleCompare = () => {
    const result = toggleCompare(product);
    if (result === "full") notify("You can compare up to 3 products.", "error");
    else
      notify(
        result === "added" ? "Added to comparison" : "Removed from comparison",
      );
  };

  const openAlert = () => {
    if (!user) {
      navigate("/login", {
        state: { from: { pathname: `/product/${product.id}` } },
      });
      return;
    }
    setTargetPrice(String(Math.floor(price * 0.9)));
    setAlertOpen(true);
  };

  const saveAlert = async (e) => {
    e.preventDefault();
    const value = Number(targetPrice);
    if (!value || value <= 0) return notify("Enter a valid price.", "error");
    if (value >= price)
      return notify(
        "Target price must be lower than the current price.",
        "error",
      );

    setIsSavingAlert(true);
    try {
      await shopService.createPriceAlert({
        productId: product.id,
        productTitle: product.title,
        targetPrice: value,
      });
      notify("Price alert saved.");
      setAlertOpen(false);
    } catch (err) {
      notify(err.message, "error");
    } finally {
      setIsSavingAlert(false);
    }
  };

  return (
    <div className="w-full max-w-[1300px] mx-auto px-4 md:px-5 pt-8 mt-10 overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center m-4 md:m-8 gap-4 text-sm text-gray-500">
        <div className="flex flex-wrap gap-2 items-center capitalize">
          <Link to="/" className="hover:text-gray-800">
            Home
          </Link>{" "}
          <span>›</span>
          <Link to="/catalog" className="hover:text-gray-800">
            Products
          </Link>{" "}
          <span>›</span>
          <Link
            to={`/catalog/${product.category}`}
            className="hover:text-gray-800"
          >
            {product.category.replace(/-/g, " ")}
          </Link>
          <span>›</span>
          <span className="text-[#FF5C35] font-medium line-clamp-1">
            {product.title}
          </span>
        </div>

        <div className="flex gap-4 md:gap-6 shrink-0 items-center">
          <button
            onClick={handleCompare}
            className={`flex items-center gap-2 transition-colors ${isInCompare(product.id) ? "text-[#FF5C35]" : "hover:text-[#FF5C35]"}`}
          >
            <FiSliders /> Compare
          </button>
          {compareItems.length >= 2 && (
            <Link
              to="/compare"
              className="text-xs text-[#FF5C35] hover:underline"
            >
              View ({compareItems.length})
            </Link>
          )}
          <button
            onClick={openAlert}
            className="flex items-center gap-2 hover:text-[#FF5C35] transition-colors"
          >
            <FiTrendingDown /> Price Drop
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
        <ProductGallery key={product.id} images={product.images} />

        <div className="flex flex-col">
          {hasDiscount(product) && (
            <span className="bg-[#FFF0EB] text-[#FF5C35] text-xs font-semibold px-3 py-1.5 rounded-md w-fit mb-4">
              {Math.round(product.discountPercentage)}% OFF
            </span>
          )}

          <h1 className="text-2xl md:text-4xl font-bold text-[#3F4254] leading-tight mb-3">
            {product.title}
          </h1>

          <div className="flex items-center gap-2 mb-4 text-sm text-gray-500">
            <FaStar className="text-yellow-400" />
            <span>{product.rating}</span>
            <span>· {product.reviews?.length || 0} reviews</span>
            {product.brand && <span>· {product.brand}</span>}
          </div>

          <div className="flex items-end gap-4 mb-6">
            <span className="text-2xl md:text-3xl font-bold text-[#3F4254]">
              ${price}
            </span>
            {hasDiscount(product) && (
              <span className="text-lg md:text-xl text-gray-400 line-through mb-1">
                ${product.price}
              </span>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <button
              disabled={!inStock}
              onClick={() => {
                addToCart(product);
                notify("Added to your bag");
              }}
              className="flex-1 bg-[#FF5C35] hover:bg-[#E04A26] disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-3 md:py-4 rounded-xl transition-colors shadow-[0_8px_20px_rgba(255,92,53,0.3)]"
            >
              {inStock ? "Add to Bag" : "Out of stock"}
            </button>
            <button
              onClick={() => toggleWishlist(product)}
              aria-label="Toggle wishlist"
              className={`w-full sm:w-14 h-12 sm:h-14 flex items-center justify-center rounded-xl transition-colors ${
                isInWishlist(product.id)
                  ? "bg-red-50 text-red-500"
                  : "bg-white text-[#FF5C35] border border-gray-200 hover:bg-orange-50"
              }`}
            >
              {isInWishlist(product.id) ? (
                <FaHeart size={22} />
              ) : (
                <FiHeart size={24} />
              )}
            </button>
          </div>

          <div className="border border-gray-200 rounded-2xl p-4 md:p-6 flex flex-col sm:flex-row mb-6">
            <div className="flex-1 border-b sm:border-b-0 sm:border-r border-gray-100 pb-4 sm:pb-0 sm:pr-6 mb-4 sm:mb-0">
              <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center text-gray-500 mb-3">
                <FiTruck size={20} />
              </div>
              <p className="text-xs text-gray-400 mb-1">Shipping:</p>
              <p className="text-sm font-semibold text-[#3F4254] mb-1">
                {product.shippingInformation || "Standard shipping"}
              </p>
              <p
                className={`text-xs font-medium ${inStock ? "text-green-600" : "text-red-500"}`}
              >
                {product.availabilityStatus ||
                  (inStock ? "In Stock" : "Out of stock")}
              </p>
            </div>
            <div className="flex-1 sm:pl-6">
              <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center text-gray-500 mb-3">
                <FiRotateCcw size={20} />
              </div>
              <p className="text-xs text-gray-400 mb-1">Returns:</p>
              <p className="text-sm font-semibold text-[#3F4254] mb-1">
                {product.returnPolicy || "See return policy"}
              </p>
              <p className="text-xs text-[#3F4254] font-medium">
                {product.warrantyInformation || "Standard warranty"}
              </p>
            </div>
          </div>

          <div className="border border-gray-200 rounded-2xl p-4 md:p-5 flex items-center gap-3 bg-white">
            <FiMessageSquare size={20} className="text-gray-400 shrink-0" />
            <p className="text-xs md:text-sm text-gray-600">
              Need some help?{" "}
              <button
                onClick={() => navigate("/support")}
                className="font-semibold text-[#3F4254] hover:underline"
              >
                Contact us
              </button>
            </p>
          </div>
        </div>
      </div>

      <div className="my-8 md:my-12 space-y-4 md:space-y-6">
        <Accordion title="Product Information" defaultOpen>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-12 mt-4">
            <div className="md:col-span-1 space-y-4 md:space-y-8">
              <p className="font-semibold text-[#3F4254] text-sm">Overview</p>
              <p className="font-semibold text-[#3F4254] text-sm">Highlights</p>
            </div>
            <div className="md:col-span-3 space-y-4 md:space-y-8">
              <p className="text-sm text-gray-500 leading-relaxed">
                {product.description}
              </p>
              <ul className="space-y-2 md:space-y-4 text-xs md:text-sm text-gray-500 font-medium">
                <li>
                  <span className="text-gray-800">Brand:</span>{" "}
                  {product.brand || "N/A"}
                </li>
                <li>
                  <span className="text-gray-800">Category:</span>{" "}
                  {product.category}
                </li>
                <li>
                  <span className="text-gray-800">Stock:</span> {product.stock}{" "}
                  units available
                </li>
                <li>
                  <span className="text-gray-800">Rating:</span>{" "}
                  {product.rating} / 5
                </li>
              </ul>
            </div>
          </div>
        </Accordion>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 items-start">
          <Accordion title="Specifications">
            <ul className="space-y-3 text-sm text-gray-500">
              {product.sku && (
                <li>
                  <span className="text-gray-800">SKU:</span> {product.sku}
                </li>
              )}
              {product.weight && (
                <li>
                  <span className="text-gray-800">Weight:</span>{" "}
                  {product.weight}
                </li>
              )}
              {product.dimensions && (
                <li>
                  <span className="text-gray-800">Dimensions:</span>{" "}
                  {product.dimensions.width} × {product.dimensions.height} ×{" "}
                  {product.dimensions.depth}
                </li>
              )}
              {product.minimumOrderQuantity && (
                <li>
                  <span className="text-gray-800">Min. order:</span>{" "}
                  {product.minimumOrderQuantity}
                </li>
              )}
              {product.tags?.length > 0 && (
                <li>
                  <span className="text-gray-800">Tags:</span>{" "}
                  {product.tags.join(", ")}
                </li>
              )}
            </ul>
          </Accordion>

          <Accordion title={`Reviews (${product.reviews?.length || 0})`}>
            {product.reviews?.length ? (
              <ul className="space-y-5">
                {product.reviews.map((r, i) => (
                  <li key={i} className="text-sm">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-gray-800">
                        {r.reviewerName}
                      </span>
                      <span className="flex items-center gap-1 text-gray-500">
                        <FaStar className="text-yellow-400" /> {r.rating}
                      </span>
                    </div>
                    <p className="text-gray-500">{r.comment}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-500">No reviews yet.</p>
            )}
          </Accordion>
          <Accordion title="Questions & Answers">
            <ProductQA productId={product.id} />
          </Accordion>
        </div>
      </div>

      <Modal
        isOpen={alertOpen}
        onClose={() => setAlertOpen(false)}
        title="Price Drop Alert"
      >
        <form onSubmit={saveAlert} className="flex flex-col gap-4">
          <p className="text-sm text-gray-500">
            Current price: <b>${price}</b>. We’ll save your target price for
            this product.
          </p>
          <input
            type="number"
            min="1"
            step="0.01"
            value={targetPrice}
            onChange={(e) => setTargetPrice(e.target.value)}
            className="border border-gray-300 rounded-2xl px-4 py-2 outline-0 focus:border-blue-400"
            placeholder="Target price"
          />
          <LoadingButton
            type="submit"
            isLoading={isSavingAlert}
            loadingText="Saving..."
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl cursor-pointer"
          >
            Save alert
          </LoadingButton>
        </form>
      </Modal>
    </div>
  );
}
