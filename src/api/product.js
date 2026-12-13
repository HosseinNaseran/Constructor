import axios from "axios";

const API_BASE_URL = "https://dummyjson.com";
const TECH_CATEGORIES = [
  "smartphones",
  "laptops",
  "tablets",
  "mobile-accessories",
  "mens-watches",
  "womens-watches",
];

let techCache = null;

export const getTechProducts = async () => {
  if (techCache) return techCache;
  try {
    const responses = await Promise.all(
      TECH_CATEGORIES.map((c) => axios.get(`${API_BASE_URL}/products/category/${c}`))
    );
    techCache = responses.flatMap((r) => r.data.products);
    return techCache;
  } catch (error) {
    console.error("Failed to load tech products:", error);
    return [];
  }
};

export const getProductsByCategory = async (category = "") => {
  if (!category) return getTechProducts();
  try {
    const res = await axios.get(`${API_BASE_URL}/products/category/${category}`);
    return res.data.products;
  } catch (error) {
    console.error(`Failed to load category ${category}:`, error);
    return [];
  }
};

export const getProductById = async (id) => {
  try {
    const res = await axios.get(`${API_BASE_URL}/products/${id}`);
    return res.data;
  } catch (error) {
    console.error(`Failed to load product ${id}:`, error);
    return null;
  }
};


export const searchProducts = async (query) => {
  const term = query.trim().toLowerCase();
  if (!term) return [];
  try {
    const [{ data }, tech] = await Promise.all([
      axios.get(`${API_BASE_URL}/products/search`, { params: { q: term, limit: 100 } }),
      getTechProducts(),
    ]);
    const fromApi = data.products.filter((p) => TECH_CATEGORIES.includes(p.category));
    const fromBrand = tech.filter((p) => p.brand?.toLowerCase().includes(term));
    return [...new Map([...fromApi, ...fromBrand].map((p) => [p.id, p])).values()];
  } catch (error) {
    console.error(`Search failed for "${query}":`, error);
    return [];
  }
};

export const getSaleProducts = async () =>
  (await getTechProducts())
    .filter((p) => (p.discountPercentage || 0) >= 10)
    .sort((a, b) => b.discountPercentage - a.discountPercentage);

export const getNewProducts = async () =>
  [...(await getTechProducts())]
    .sort((a, b) => new Date(b.meta?.createdAt || 0) - new Date(a.meta?.createdAt || 0))
    .slice(0, 24);