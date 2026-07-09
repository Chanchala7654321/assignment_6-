import axios from "axios";

const API = axios.create({
  baseURL: "https://dummyjson.com",
});

// Get all products
export const getProducts = async () => {
  const response = await API.get("/products");
  return response.data;
};

// Get a single product
export const getProductById = async (id) => {
  const response = await API.get(`/products/${id}`);
  return response.data;
};

// Get all carts
export const getCarts = async () => {
  const response = await API.get("/carts");
  return response.data;
};

// Add product to cart
export const addToCart = async (productId) => {
  const response = await API.post("/carts/add", {
    userId: 1,
    products: [
      {
        id: productId,
        quantity: 1,
      },
    ],
  });

  return response.data;
};