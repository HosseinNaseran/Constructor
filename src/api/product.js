import axios from "axios";
import { cached } from "./cache";

const TTL = 10 * 60 * 1000;

export const TECH_CATEGORIES = [
  "smartphones",
  "laptops",
  "tablets",
  "mobile-accessories",
  "mens-watches",
  "womens-watches",
];


const LIST_FIELDS = "id,title,price,discountPercentage,rating,stock,brand,category,thumbnail,tags,meta";


const api = axios.create({ baseURL: "https://dummyjson.com", timeout: 10000 });

const fetchTechProducts = () =>
  cached("tech-products", TTL, async () => {
    const { data } = await api.get("/products", { params: { limit: 0, select: LIST_FIELDS } });
    return data.products.filter((p) => TECH_CATEGORIES.includes(p.category));
  });


export const getTechProducts = () => fetchTechProducts().catch(() => []);

export const getProductsByCategory = async (category = "") => {
  const list = await fetchTechProducts();
  return category ? list.filter((p) => p.category === category) : list;
};

export const getProductById = (id) =>
  cached(`product-${id}`, TTL, async () => (await api.get(`/products/${id}`)).data).catch(() => null);


export const searchProducts = async (query) => {
  const term = query.trim().toLowerCase();
  if (!term) return [];
  const list = await fetchTechProducts();
  return list.filter((p) =>
    [p.title, p.brand, p.category.replace(/-/g, " "), ...(p.tags || [])].some((v) =>
      v?.toLowerCase().includes(term)
    )
  );
};

export const getSaleProducts = async () =>
  (await fetchTechProducts())
    .filter((p) => (p.discountPercentage || 0) >= 10)
    .sort((a, b) => b.discountPercentage - a.discountPercentage);

export const getNewProducts = async () =>
  [...(await fetchTechProducts())]
    .sort((a, b) => new Date(b.meta?.createdAt || 0) - new Date(a.meta?.createdAt || 0))
    .slice(0, 24);