// src/api/products.js
import axios from "axios";

const API_BASE_URL = "https://dummyjson.com";

export const getTechProducts = async () => {
  try {
    
    const techCategories = ['smartphones', 'laptops', 'tablets', 'gaming', 'audio'];
    
  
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

export const getProductById = async (id) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/products/${id}`);
    return response.data;
  } catch (error) {
    console.error(`خطا در دریافت محصول با id ${id}:`, error);
    return null;
  }
};