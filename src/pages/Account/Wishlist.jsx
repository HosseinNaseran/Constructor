import { useWishlist } from "../../context/WishlistContext";
import ProductList from "../../components/ProductList";
import Section from "../../components/Section";

export default function Wishlist() {
  const { wishlistItems } = useWishlist();
  
  
  const likedIds = wishlistItems.map(item => item.id);

  return (
    <div className="w-full flex flex-col items-center mt-10">
      <h1 className="text-2xl text-gray-600 font-bold mb-8">My Wishlist</h1>
      
      <Section title="Saved Items">
        {wishlistItems.length === 0 ? (
          <p className="text-center text-gray-500 py-10">Your wishlist is empty. Start adding some products!</p>
        ) : (
          <ProductList productIds={likedIds} />
        )}
      </Section>
    </div>
  );
}