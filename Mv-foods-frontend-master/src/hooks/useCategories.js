import { useEffect, useState } from "react";
import { fetchCategories } from "../api/category.api";

const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchCategories();
        setCategories(data.filter(cat => cat.isActive));
      } catch (error) {
        console.error("Category fetch error", error);
      } finally {
        setLoading(false);
      }
    };

    loadCategories();
  }, []);

  return { categories, loading };
};

export default useCategories;
