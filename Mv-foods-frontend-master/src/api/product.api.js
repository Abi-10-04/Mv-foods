import axios from "axios";
import { ENV } from "../config/env";

const API = axios.create({
  baseURL: `${ENV.API_BASE_URL}/products`,
});

/**
 * GET ALL PRODUCTS
 */
export const getProducts = async () => {
  const res = await API.get("/");
  return res.data; // { success, count, data }
};

/**
 * GET SINGLE PRODUCT
 */
export const getProductById = async (id) => {
  const res = await API.get(`/${id}`);
  return res.data; // { success, data }
};
