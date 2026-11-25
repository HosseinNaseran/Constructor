import axios from "axios";

const API_BASE_URL = "https://dummyjson.com";
export const getTechProducts = async () => {
  try {
    const techCategories = ['smartphones', 'laptops', 'tablets', 'mobile-accessories'];
    
    const requests = techCategories.map(category => 
      axios.get(`${API_BASE_URL}/products/category/${category}`)
    );
    
    const responses = await Promise.all(requests);
    const allTechProducts = responses.flatMap(response => response.data.products);
    
    return allTechProducts;
  } catch (error) {
    console.error("خطا در دریافت محصولات تکنولوژی:", error);
    return [];
  }
};

export const getProductsByCategory = async (category = "") => {
  
  if (!category) {
    return getTechProducts();
  }
  

  try {
    const response = await axios.get(`${API_BASE_URL}/products/category/${category}`);
    return response.data.products;
  } catch (error) {
    console.error(`خطا در دریافت محصولات دسته ${category}:`, error);
    return [];
  }
};


export const getProductById = async (id) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/products/${id}`);
    return response.data;
  } catch (error) {
    console.error(`خطا در دریافت محصول با id ${id}:`, error);
    return null;
  }
};
export const getProductsByBrand = async (brandName) => {
  try {
    
    const techProducts = await getTechProducts();
    
  
    const filtered = techProducts.filter(
      (p) => p.brand && p.brand.toLowerCase() === brandName.toLowerCase()
    );
    
    return filtered;
  } catch (error) {
    console.error(`خطا در دریافت محصولات برند ${brandName}:`, error);
    return [];
  }
};