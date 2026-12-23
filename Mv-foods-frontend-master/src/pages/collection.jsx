import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import ProductCard from "../components/ui/ProductCard";
import { fetchProducts } from "../store/slices/product.slice";
import { FilterOutlined, CloseOutlined } from "@ant-design/icons";

const Collection = () => {
  const dispatch = useDispatch();
  const { slug } = useParams(); // ✅ category slug from URL

  const { list: products, loading } = useSelector((state) => state.products);

  const [selectedCategories, setSelectedCategories] = useState([]);
  const [stockFilter, setStockFilter] = useState(null);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // 🔥 Fetch all products
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // 🔥 Apply category from URL automatically
  useEffect(() => {
    if (slug) {
      setSelectedCategories([slug]);
    } else {
      setSelectedCategories([]);
    }
  }, [slug]);

  // 🧠 Unique categories
  const categories = [
    ...new Set(products.map((p) => p.category?.slug).filter(Boolean)),
  ];

  const toggleCategory = (cat) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const clearAll = () => {
    setSelectedCategories([]);
    setStockFilter(null);
  };

  // 🎯 FILTER PRODUCTS
  const filteredProducts = products.filter((p) => {
    const categoryMatch =
      selectedCategories.length === 0 ||
      selectedCategories.includes(p.category?.slug);

    const stockMatch =
      stockFilter === null ||
      (stockFilter ? p.currentStock > 0 : p.currentStock <= 0);

    return categoryMatch && stockMatch;
  });

  const FilterContent = () => (
    <>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-lg">Filters</h3>
        <button
          onClick={clearAll}
          className="text-sm text-blue-600 hover:underline"
        >
          Clear All
        </button>
      </div>

      {/* CATEGORY FILTER */}
      <div>
        <h4 className="font-medium mb-2">Category</h4>
        <div className="space-y-2">
          {categories.map((cat) => (
            <label key={cat} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat)}
                onChange={() => toggleCategory(cat)}
              />
              {cat.replace("-", " ")}
            </label>
          ))}
        </div>
      </div>
    </>
  );

  return (
    <div className="container mx-auto px-4 py-6 bg-[#FAF8F2]">
      {/* MOBILE FILTER BUTTON */}
      <div className="md:hidden mb-4">
        <button
          onClick={() => setMobileFilterOpen(true)}
          className="flex items-center gap-2 border px-4 py-2 bg-white rounded-md"
        >
          <FilterOutlined />
          Filters
        </button>
      </div>

      <div className="flex gap-8">
        {/* DESKTOP FILTER */}
        <aside className="w-64 hidden md:block bg-white p-4 rounded-md">
          <FilterContent />
        </aside>

        {/* PRODUCTS */}
        <section className="flex-1">
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl shadow p-4 animate-pulse"
                >
                  {/* image skeleton */}
                  <div className="w-full h-40 bg-gray-200 rounded-xl mb-4" />

                  {/* title skeleton */}
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
                  <div className="h-4 bg-gray-200 rounded w-1/2 mb-4" />

                  {/* price skeleton */}
                  <div className="h-5 bg-gray-300 rounded w-1/3 mb-4" />

                  {/* button skeleton */}
                  <div className="h-9 bg-gray-200 rounded-lg w-full" />
                </div>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <p className="text-center text-gray-500">No products found</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>

      {/* MOBILE FILTER DRAWER */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-black/40">
          <div className="absolute right-0 top-0 h-full w-80 bg-white p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">Filters</h3>
              <button onClick={() => setMobileFilterOpen(false)}>
                <CloseOutlined />
              </button>
            </div>

            <FilterContent />

            <button
              onClick={() => setMobileFilterOpen(false)}
              className="mt-6 w-full bg-green-700 text-white py-2 rounded-md"
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Collection;
