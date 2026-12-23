import { Link } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../../store/slices/product.slice";
import ProductCard from "../ui/ProductCard";

const NewArrival = () => {
  const dispatch = useDispatch();

  const { list: products, loading } = useSelector(
    (state) => state.products
  );

  // ✅ Fetch products only once
  useEffect(() => {
    if (!products || products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch]);

  // ✅ Filter new arrivals
  const newArrivals = products.filter(
    (product) =>
      product.productType === "new_arrival" && product.isActive
  );

  return (
    <section className="mt-10">
      {/* HEADER */}
      <div className="mb-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-2">
          <div>
            <h1 className="text-xl md:text-4xl font-bold text-gray-900 mb-2">
              Crispy Chips of South
            </h1>

            <h2 className="text-xl md:text-3xl font-bold text-green-600">
              No Palm Oil & No Preservatives
              <svg
                className="inline-block ml-2 w-40 h-2"
                viewBox="0 0 160 8"
                fill="none"
              >
                <path
                  d="M2 6C50 2 110 2 158 6"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </h2>
          </div>

          <Link to="/collection">
            <button className="px-6 py-2 bg-white border-2 border-[#2E8B57] text-[#2E8B57] rounded-full font-semibold hover:bg-green-600 hover:text-white transition">
              Show more
            </button>
          </Link>
        </div>
      </div>

      {/* TITLE */}
      <div className="mb-8">
        <h3 className="text-3xl font-bold text-center text-gray-800">
          New Arrivals
        </h3>
      </div>

      {/* CONTENT */}
      {loading ? (
        <p className="text-center text-gray-500">Loading products...</p>
      ) : newArrivals.length === 0 ? (
        <p className="text-center text-gray-500">
          No new arrivals available
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {newArrivals.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
};

export default NewArrival;
