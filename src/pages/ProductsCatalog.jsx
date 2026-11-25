import { useParams } from "react-router-dom";
import ProductList from "../components/ProductList";

export default function ProductsCatalog() {

  const { category ,query } = useParams(); 
  const activeCategory = category || "";

  return (
    <div className="max-w-325 mx-auto px-5">
      
      <ProductList category={activeCategory} query={query}/>
    </div>
  );
}