import { MdMail } from "react-icons/md";
import AdAirpod from "../assets/ad-Airpod.jpg";
import AdGoogle from "../assets/ad-google.jpg";
import AdSamsung from "../assets/ad-samsung.jpg";
import AdIpad from "../assets/ad-ipad.jpg";
import AdStadia from "../assets/ad-stadia.jpg";
import { Link } from "react-router-dom";
import { bannerItems, product } from "../constants";

export default function Home() {




  return (
    <div className="w-fit mx-10 mt-20">
      <header className="flex  flex-col md:flex-row justify-between  p-7 mt-20 gap-6">
        <div className="relative">
          <span className="absolute -top-12 md:-top-16 text-6xl md:text-9xl font-bold text-gray-100 select-none">
            New
          </span>
          <h1 className="relative text-2xl font-bold">
            Hypermarket Electronics
          </h1>
        </div>

        <div className="flex h-fit gap-5 items-center">
          <div className="rounded-3xl shadow-sm p-3 px-5 gap-2 shadow-gray-300 flex items-center ">
            <MdMail className="text-gray-400" />
            <input
              type="email"
              id="email"
              name="email"
              className="outline-0 text-sm"
              placeholder="Your Email"
            />
          </div>
          <div>
            <button
              type="button"
              className="py-3 px-4 text-[14px] font-bold text-white bg-orange-500 rounded-3xl"
            >
              Subscribe
            </button>
          </div>
        </div>
      </header>
      <main className="my-10 px-4">
        <div className="grid grid-cols-6 gap-6 max-w-6xl mx-auto">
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
        <div className="grid grid-cols-4 gap-7 text-center"> 
          {product.map(product=>(
            <div className="relative product-card py-10 gap-10 px-4 flex flex-col items-center shadow rounded-2xl items-cente" key={product.id}  >
            <img src={product.img} alt={product.name} className={product.class} />
            
            <span>{product.name}</span>
            <span className="text-gray-400">$950.00</span>
            </div>
          ))}
        </div>
      </main>
      

    </div>
  );
}
