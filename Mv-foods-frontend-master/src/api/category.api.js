import axios from "axios";
import { ENV } from "../config/env";

const API = axios.create({
  baseURL: `${ENV.API_BASE_URL}/categories`,
});

export const fetchCategories = async () => {
  const res = await API.get("/");
  return res.data.data;
};
