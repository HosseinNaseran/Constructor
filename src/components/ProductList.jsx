import { useEffect, useState } from "react";
import { getTechProducts } from "../api/product";
import { Link } from "react-router-dom";



export default function ProductList({productIds}){
    
    const [products, setProducts] = useState([])
    const [isloading , setIsloading ] = useState(true)

    useEffect(()=>{
        const fetchProducts = async ()=>{
            setIsloading(true)
            const allProducts = await getTechProducts();
            if (productIds && productIds.length > 0) {
                const filtered = allProducts.filter(p=>productIds.includes(p.id))
                setProducts(filtered)
            } else{
                setProducts(allProducts)
            }
            setIsloading(false)
        }
        fetchProducts()
    }, [productIds])
    if (isloading) return <p>Loading...</p>
    return(
         <div className="grid grid-cols-2 md:grid-cols-4 gap-5 text-center w-fit py-40">
        {products.map((p) => (
          <Link to={`/product/${p.id}`}
            key={p.id}
            className="py-10 gap-4  flex flex-col items-center shadow-lg rounded-2xl bg-white hover:scale-105 transition-transform duration-300"
          >
            <img
              src={p.thumbnail}
              alt={p.title}
              className="w-32 h-32 object-contain"
            />
            <span className="font-medium text-sm">{p.title}</span>
            <span className="text-gray-400">${p.price}</span>
          </Link>
        ))}
      </div>


    )
}