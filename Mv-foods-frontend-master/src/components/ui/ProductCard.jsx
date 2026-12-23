import { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../../store/slices/cart.slice";
import { Link } from "react-router-dom";
import { getDiscountPercent } from "../../utils/getDiscount";

const PRODUCT_TYPE_CONFIG = {
  new_arrival: {
    label: "New Arrival",
    badge: "bg-green-600",
    border: "border-green-500",
  },
  best_seller: {
    label: "Best Seller",
    badge: "bg-orange-600",
    border: "border-green-500",
  },
};

const ProductCard = ({ product }) => {
  const [hover, setHover] = useState(false);
  const dispatch = useDispatch();

  const resolveImage = (url) => {
    if (!url) return "/placeholder.png";
    if (url.startsWith("http")) return url;
    return `${import.meta.env.VITE_API_BASE_URL}${url}`;
  };

  const priceData = product.price || {};

  let displayPrice = 0;
  let mrp = null;

  switch (priceData.role) {
    case "wholesale":
      displayPrice = priceData.finalPrice ?? priceData.wholesale_price;
      mrp = priceData.wholesale_price;
      break;

    case "customer":
      displayPrice = priceData.finalPrice ?? priceData.customer_price;
      mrp = priceData.customer_price;
      break;

    case "admin":
    default:
      displayPrice = priceData.customer_price;
      mrp = priceData.wholesale_price;
      break;
  }

  const discount = mrp ? getDiscountPercent(mrp, displayPrice) : 0;

  const images = product.images || [];
  const image1 = images[0]?.url;
  const image2 = images[1]?.url || image1;

  const typeConfig =
    PRODUCT_TYPE_CONFIG[product.productType] ||
    PRODUCT_TYPE_CONFIG.new_arrival;

  return (
    <div
      className={`relative border-2 ${typeConfig.border} rounded-2xl bg-white flex flex-col h-full hover:shadow-lg transition`}
    >
      {/* BADGE */}
      <span
        className={`absolute top-3 left-3 text-xs text-white px-3 py-1 rounded-full font-semibold ${typeConfig.badge}`}
      >
        {typeConfig.label}
      </span>

      {/* CLICKABLE AREA WITH LINK */}
      <Link
        to={`/${product?.category?.name}/${product?.name}`}
        state={{ productId: product._id }}
        className="h-44 sm:h-56 bg-[#F7F1DD] rounded-xl flex items-center p-2 justify-center mb-3 cursor-pointer"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <img
          src={resolveImage(hover ? image2 : image1)}
          alt={product.name}
          className="h-full object-contain"
        />
      </Link>

      <div className="p-4 flex flex-col flex-grow">
        {/* NAME */}
        <h3 className="text-center font-semibold text-sm sm:text-base min-h-[40px]">
          {product.name}
        </h3>

        {/* CATEGORY */}
        <p className="text-center text-xs text-gray-500">
          {product.category?.name}
        </p>

        {/* DISCOUNT */}
        {discount > 0 && (
          <p className="text-center text-green-600 font-bold text-sm mt-1">
            {discount}% OFF
          </p>
        )}

        {/* PRICE */}
        <div className="flex justify-center gap-3 mt-1">
          <span className="text-lg font-bold">₹{displayPrice}</span>
          {mrp && mrp !== displayPrice && (
            <span className="text-gray-400 line-through text-sm">
              ₹{mrp}
            </span>
          )}
        </div>

        {/* ADD TO CART */}
        <button
          onClick={() =>
            dispatch(
              addToCart({
                items: [
                  {
                    productId: product._id,
                    quantity: 1,
                  },
                ],
              })
            )
          }
          className="mt-auto w-full bg-[#2E8B57] text-white py-2 rounded-full font-semibold hover:bg-green-700 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
