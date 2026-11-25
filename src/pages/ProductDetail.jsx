import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../api/product";
import ProductGallery from "../components/ProductGallery";
import {
  FiMapPin,
  FiTruck,
  FiMessageSquare,
  FiHeart,
  FiSliders,
  FiTrendingDown,
} from "react-icons/fi";
import Accordion from "../components/Accordion";
import { FaHeart } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart();
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setIsLoading(true);
        const data = await getProductById(id);

        if (data) {
          setProduct(data);
        } else {
          setError("Product not found");
        }
      } catch (err) {
        setError("Something went wrong");
      } finally {
        setIsLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (isLoading) return <p className="text-center py-20">Loading...</p>;
  if (error) return <p className="text-center py-20 text-red-500">{error}</p>;
  if (!product) return null;
  return (
    <div className="max-w-325 mx-auto px-5 pt-8 mt-20">
      <div className="flex justify-between items-center m-8 text-sm text-gray-500">
        <div className="flex gap-2 items-center capitalize">
          <Link to="/" className="hover:text-gray-800">
            Home
          </Link>{" "}
          <span>›</span>
          <Link to="/catalog" className="hover:text-gray-800">
            Products
          </Link>{" "}
          <span>›</span>
          <span className="text-gray-500">{product.category}</span>{" "}
          <span>›</span>
          <span className="text-[#FF5C35] font-medium">{product.title}</span>
        </div>
        <div className="flex gap-6">
          <button className="flex items-center gap-2 hover:text-gray-800">
            <FiSliders /> Compare
          </button>
          <button className="flex items-center gap-2 hover:text-gray-800">
            <FiTrendingDown /> Price Drop
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <div className="flex flex-col">
          <span className="bg-[#FFF0EB] text-[#FF5C35] text-xs font-semibold px-3 py-1.5 rounded-md w-fit mb-6">
            Free Shipping
          </span>

          <h1 className="text-4xl font-bold text-[#3F4254] leading-tight mb-4">
            {product.title}
          </h1>

          <div className="flex items-end gap-4 mb-8">
            <span className="text-3xl font-bold text-[#3F4254]">
              ${product.price}
            </span>
            <span className="text-xl text-gray-400 line-through mb-1">
              ${(product.price * 2.5).toFixed(2)}
            </span>
          </div>

          <div className="flex gap-4 mb-8">
            <button
              onClick={() => addToCart(product)}
              className="flex-1 bg-[#FF5C35] hover:bg-[#E04A26] text-white font-semibold text-lg py-4 rounded-xl transition-colors shadow-[0_8px_20px_rgba(255,92,53,0.3)]"
            >
              Add to Bag
            </button>
            <button
              onClick={() => toggleWishlist(product)}
              className={`w-14 h-14 flex items-center justify-center rounded-xl transition-colors
    ${isInWishlist(product?.id) ? "bg-red-50 text-red-500" : "bg-white text-[#FF5C35] border border-gray-200 hover:bg-orange-50"}`}
            >
              {isInWishlist(product?.id) ? (
                <FaHeart size={22} />
              ) : (
                <FiHeart size={24} />
              )}
            </button>
          </div>

          <div className="border border-gray-200 rounded-2xl p-6 flex mb-6">
            <div className="flex-1 border-r border-gray-100 pr-6">
              <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center text-gray-500 mb-3">
                <FiMapPin size={20} />
              </div>
              <p className="text-xs text-gray-400 mb-1">Pickup:</p>
              <p className="text-sm font-semibold text-[#3F4254] mb-1">
                Choose a place
              </p>
              <p className="text-xs text-[#3F4254] font-medium">Free Pickup</p>
            </div>
            <div className="flex-1 pl-6">
              <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center text-gray-500 mb-3">
                <FiTruck size={20} />
              </div>
              <p className="text-xs text-gray-400 mb-1">Ships:</p>
              <p className="text-sm font-semibold text-[#3F4254] mb-1">
                2-3 weeks
              </p>
              <p className="text-xs text-[#3F4254] font-medium">
                From ${(product.price * 0.05).toFixed(0)}
              </p>
            </div>
          </div>

          <div className="border border-gray-200 rounded-2xl p-5 flex items-center gap-4 bg-white">
            <FiMessageSquare size={24} className="text-gray-400" />
            <p className="text-sm text-gray-600">
              Need some help?{" "}
              <a
                href="f#"
                className="font-semibold text-[#3F4254] hover:underline"
              >
                Contact us
              </a>
            </p>
          </div>
        </div>

        <ProductGallery images={product.images} />
      </div>

      <div className="my-12  space-y-6 ">
        <Accordion title="Product Information" defaultOpen={true}>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-12 mt-4">
            <div className="col-span-1 space-y-8">
              <p className="font-semibold text-[#3F4254] text-sm">Overview</p>
              <p className="font-semibold text-[#3F4254] text-sm pt-2">
                Highlights
              </p>
            </div>
            <div className="col-span-3 space-y-8">
              <div className="space-y-4 text-sm text-gray-500 leading-relaxed">
                <p>{product.description}</p>
              </div>
              <ul className="space-y-4 text-sm text-gray-500 font-medium">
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
                <li>
                  <span className="text-gray-800">Warranty:</span>{" "}
                  {product.warrantyInformation || "1 Year Warranty"}
                </li>
                <li>
                  <span className="text-gray-800">Shipping:</span>{" "}
                  {product.shippingInformation || "Ships in 2-3 weeks"}
                </li>
              </ul>
            </div>
          </div>
        </Accordion>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Accordion title="Compatibility">
            <p className="text-sm text-gray-500">
              Compatibility information will be displayed here.
            </p>
          </Accordion>

          <Accordion title="Questions & Answers">
            <p className="text-sm text-gray-500">
              No questions yet. Be the first to ask!
            </p>
          </Accordion>
        </div>
      </div>
    </div>
  );
}
