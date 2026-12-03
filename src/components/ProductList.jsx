import { useEffect, useState } from "react";
import { getProductsByBrand, getProductsByCategory  } from "../api/product"; 
import { Link } from "react-router-dom";
import Spinner from "./Spinner";


export default function ProductList({ productIds, category = "" , query=""}) {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      

      let allProducts = []
      if(query){
        allProducts = await getProductsByBrand(query)
      } else {
        allProducts = await getProductsByCategory(category)  
      }

      if (productIds && productIds.length > 0) {
        const filtered = allProducts.filter((p) => productIds.includes(p.id));
        setProducts(filtered);
      } else {
        setProducts(allProducts);
      }
      
      setIsLoading(false);
    };
    
    fetchProducts();
  }, [category, productIds , query]); 

  if (isLoading) return <div className="flex justify-center py-20 text-blue-600"><Spinner size={32} /></div>;
  
  if (products.length === 0) {
    return <p className="text-center py-10 text-gray-500">No products found in this category.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 py-32 px-5 w-full">
      {products.map((p) => (
        <Link
          to={`/product/${p.id}`}
          key={p.id}
          className="p-10 flex flex-col items-center min-w-3 shadow-sm border border-gray-100 rounded-2xl bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
        >
          <div className="w-36 h-36 mb-4 flex items-center justify-center">
            <img
              src={p.thumbnail}
              alt={p.title}
              className="max-w-full max-h-full object-contain"
            />
          </div>
          <span className="font-medium text-sm text-gray-800 text-center line-clamp-2 h-10 mb-2">
            {p.title}
          </span>
          <span className="text-[#FF5C35] font-bold">${p.price}</span>
        </Link>
      ))}
    </div>
  );
}