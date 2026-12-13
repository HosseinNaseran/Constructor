import { MdMail } from "react-icons/md";
import { Link } from "react-router-dom";
import { bannerItems } from "../constants";
import { useEffect, useState } from "react";
import { getTechProducts } from "../api/product";

export default function Home() {

  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [ email , setEmail] =useState("")
  useEffect(() => {
    const fetchFeatured = async () => {
      const data = await getTechProducts();
      setFeaturedProducts(data.slice(0, 4)); 
    };
    fetchFeatured();
  }, []);
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    alert(`Thanks for subscribing with: ${email}`);
    setEmail(""); 
  };

  return (
    <div className="w-full max-w-[1400px] mt-20 px-4 overflow-hidden" >
    <header className="p-7 mt-20">
  <div className="relative">
    <span className="absolute -top-12 md:-top-16 text-6xl md:text-9xl font-bold text-gray-100 select-none">New</span>
    <h1 className="relative text-2xl font-bold">Featured Electronics</h1>
  </div>
</header>
      <main className="my-10 px-4">
    <div className="grid grid-cols-2 md:grid-cols-6 gap-4 md:gap-6 max-w-6xl mx-auto">
          {bannerItems.map((item) => (
            <Link key={item.id} to={item.path} className={item.span}>
              <img
                src={item.img}
                alt={item.name}
                className="rounded-2xl w-full h-full object-cover"
              />
            </Link>
          ))}
        </div>
         <div className="relative my-30 text-center ">
          <span className="absolute -top-12 md:-top-16 right-[38%] text-6xl md:text-9xl font-bold text-gray-100 select-none">
            New
          </span>
          <h1 className="relative text-2xl font-bold text-gray-500">
            Hypermarket Electronics
          </h1>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-7 text-center"> 
          {featuredProducts.map(product=>(
            <Link to={`/product/${product.id}`} className="relative product-card py-10 gap-10 px-4 flex flex-col items-center shadow rounded-2xl items-center" key={product.id}  >
            <img src={product.thumbnail} alt={product.title} className="w-35 h-35 object-contain mb-4 z-1" />
            
            <span>{product.title}</span>
            <span className="text-gray-400">${product.price}</span>
            </Link>
          ))}
        </div>
      </main>
      

    </div>
  );
}
