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
      <header className="flex  flex-col md:flex-row justify-between  p-7 mt-20 gap-6">
        <div className="relative">
          <span className="absolute -top-12 md:-top-16 text-6xl md:text-9xl font-bold text-gray-100 select-none">
            New
          </span>
          <h1 className="relative text-2xl font-bold">
            Hypermarket Electronics
          </h1>
        </div>

      <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row h-fit gap-3 sm:gap-5 items-center w-full sm:w-auto mt-4 md:mt-0">
  
  <div className="rounded-3xl shadow-sm p-3 px-5 gap-2 shadow-gray-300 flex items-center w-full sm:w-auto">
    <MdMail className="text-gray-400 shrink-0" />
    <input
      type="email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      className="outline-0 text-sm w-full sm:w-48 min-w-0" 
      placeholder="Your Email"
      required
    />
  </div>
  
    
  <div className="w-full sm:w-auto">
    <button
      type="submit"
      className="w-full sm:w-auto py-3 px-4 text-[14px] font-bold text-white bg-orange-500 hover:bg-orange-600 rounded-3xl transition-colors"
    >
      Subscribe
    </button>
  </div>
</form>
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
            <Link to={`/product/${product.id}`} className="relative product-card py-10 gap-10 px-4 flex flex-col items-center shadow rounded-2xl items-cente" key={product.id}  >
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
