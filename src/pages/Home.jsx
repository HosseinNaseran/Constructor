import { Link } from "react-router-dom";
import { bannerItems } from "../constants";
import { useEffect, useState } from "react";
import { getTechProducts } from "../api/product";
import { useLanguage } from "../context/LanguageContext";

export default function Home() {
  const { t } = useLanguage();
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    const fetchFeatured = async () => {
      const data = await getTechProducts();
      setFeaturedProducts(data.slice(0, 4));
    };
    fetchFeatured();
  }, []);

  return (
    <div className="w-full max-w-350 mx-auto mt-20 px-4 overflow-hidden bg-surface text-text-main">
      <header className="p-7 mt-20">
        <div className="relative">
          <span className="absolute -top-12 md:-top-16 text-6xl md:text-9xl font-bold text-ghost-text select-none">
            {t("newBadge")}
          </span>
          <h1 className="relative text-2xl font-bold">
            {t("featuredElectronics")}
          </h1>
        </div>
      </header>

      <main className="my-10 px-4">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 md:gap-6 max-w-6xl mx-auto">
          {bannerItems.map((item, i) => (
            <Link
              key={item.id}
              to={item.path}
              className={`${item.span} block overflow-hidden rounded-2xl ${
                item.span === "col-span-3" ? "aspect-3/2" : "aspect-square"
              }`}
            >
              <img
                src={item.img}
                alt={t(item.name)}
                loading={i < 2 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "auto"}
                decoding="async"
                className="w-full h-full object-cover"
              />
            </Link>
          ))}
        </div>

        <div className="relative my-30 text-center">
          <span className="absolute -top-12 md:-top-16 right-[38%] text-6xl md:text-9xl font-bold text-ghost-text select-none">
            {t("newBadge")}
          </span>
          <h1 className="relative text-2xl font-bold text-text-muted">
            {t("hypermarketElectronics")}
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-7 text-center">
          {featuredProducts.length === 0 
          ? Array.from({length : 4} , (_,i) =>(
            <div key={i} className="h-90 rounded-2xl bg-subtle animate-pulse" />)) :
          featuredProducts.map((product) => (
            <Link
            to={`/product/${product.id}`}
            className="relative product-card py-10 gap-10 px-4 flex flex-col items-center shadow rounded-2xl"
            key={product.id}
            >
            <img
            src={product.thumbnail}
                alt={product.title}
                className="w-35 h-35 object-contain mb-4 z-1"
                />
                <span>{t(product.title)}</span>
                <span className="text-gray-400">${product.price}</span>
                </Link>
              ))}
            
        </div>
      </main>
    </div>
  );
}
