import { use, useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductById } from "../store/slices/product.slice";
import { addToCart, updateCartItem } from "../store/slices/cart.slice";
import Magnifier from "react-magnifier";
import BestSeller from "../components/sections/BestSeller";
import { CheckCircleFilled } from "@ant-design/icons";

import Icon1 from "../../src/assets/single-product/icon1.png";
import Icon2 from "../../src/assets/single-product/icon2.png";
import Icon3 from "../../src/assets/single-product/icon3.png";
import ReviewList from "../components/reviews/ReviewList";
const SingleProduct = () => {
  const location = useLocation();
  const productId = location.state?.productId;
  const { id } = useParams();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const user = useSelector((state) => state.auth?.user);
  const role = user?.role || "customer";

  const { selected: product, loading } = useSelector((state) => state.products);

  const [activeImage, setActiveImage] = useState(null);
  const [quantity, setQuantity] = useState(1);

  // Sync with cart
  useEffect(() => {
    if (product && cartItems) {
      const cartItem = cartItems.find((item) => (item.product?._id || item.product) === product._id);
      if (cartItem) {
        setQuantity(cartItem.cartQuantity || cartItem.quantity);
      }
    }
  }, [product, cartItems]);

  // Handle quantity change
  const handleQuantityChange = (newQty) => {
    const validQty = Math.max(1, newQty);
    setQuantity(validQty);

   
    const inCart = cartItems.find((item) => (item.product?._id || item.product) === product._id);
    if (inCart) {
      dispatch(updateCartItem({ productId: product._id, quantity: validQty }));
    }
  };

  // ✅ INLINE IMAGE RESOLVER (NO UTILS)
  const resolveImage = (url) => {
    if (!url) return "/placeholder.png";
    if (url.startsWith("http")) return url;
    return `${import.meta.env.VITE_API_BASE_URL}${url}`;
  };

  // ✅ FETCH PRODUCT
  useEffect(() => {
    if (productId) {
      dispatch(fetchProductById({ id: productId }));
    }
  }, [productId, dispatch]);

  // ✅ SET DEFAULT IMAGE
  useEffect(() => {
    if (product?.images?.length) {
      setActiveImage(product.images[0].url);
    }
  }, [product]);

if (loading) {
  return (
    <div className="min-h-screen bg-[#FAF8F2] py-6 px-3">
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-xl p-6 grid md:grid-cols-2 gap-8">

        {/* LEFT — IMAGE SKELETONS */}
        <div>
          {/* Main Image Skeleton */}
          <div className="border-2 border-[#2E8B57] rounded-xl p-4">
            <div className="w-full h-[380px] md:h-[430px] bg-gray-200 rounded-xl animate-pulse" />
          </div>

          {/* Thumbnails Skeleton */}
          <div className="grid grid-cols-4 gap-3 mt-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-20 bg-gray-200 rounded-lg animate-pulse"
              />
            ))}
          </div>
        </div>

        {/* RIGHT — TEXT SKELETONS */}
        <div className="space-y-4">
          <div className="h-6 bg-gray-200 rounded w-2/3 animate-pulse" />
          <div className="h-5 bg-gray-200 rounded w-1/3 animate-pulse" />
          <div className="h-5 bg-gray-200 rounded w-1/2 animate-pulse" />

          <div className="h-24 bg-gray-100 rounded-xl animate-pulse" />

          <div className="flex gap-4 mt-4">
            <div className="h-10 w-32 bg-gray-200 rounded-full animate-pulse" />
            <div className="h-10 w-32 bg-gray-200 rounded-full animate-pulse" />
          </div>

          <div className="h-24 bg-gray-100 rounded-xl animate-pulse" />
        </div>
      </div>
    </div>
  );
}


  if (!product) {
    return <p className="text-center py-20">Product not found</p>;
  }

  const images = product.images || [];

  const getRolePricing = () => {
    const p = product?.price || {};

    const calcFinal = (price, discount) =>
      discount > 0 ? Math.round(price - (price * discount) / 100) : price;

    const customerPrice = p.customer_price || 0;
    const customerDiscount = p.customer_discount || 0;
    const wholesalePrice = p.wholesale_price || 0;
    const wholesaleDiscount = p.wholesale_discount || 0;

    return {
      customer: {
        price: customerPrice,
        discount: customerDiscount,
     
        finalPrice: p.finalPrice && role === "customer" ? p.finalPrice : calcFinal(customerPrice, customerDiscount),
      },
      wholesale: {
        price: wholesalePrice,
        discount: wholesaleDiscount,
      
        finalPrice: p.finalPrice && role === "wholesale" ? p.finalPrice : calcFinal(wholesalePrice, wholesaleDiscount),
      },
    };
  };

  const pricing = getRolePricing();



  return (
    <div className="min-h-screen bg-[#FAF8F2] py-6 px-3">
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-xl p-6 grid md:grid-cols-2 gap-8">
        {/* LEFT */}
        <div>
          <div className="border-2 border-[#2E8B57] rounded-xl p-4">
            <Magnifier
              src={resolveImage(activeImage)}
              zoomFactor={1.8}
              mgShape="square"
              mgWidth={160}
              mgHeight={160}
            />
          </div>

          <div className="grid grid-cols-4 gap-3 mt-4">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(img.url)}
                className={`border rounded-lg p-1 ${activeImage === img.url ? "border-green-600" : ""
                  }`}
              >
                <img
                  src={resolveImage(img.url)}
                  alt={product.name}
                  className="h-20 object-contain mx-auto"
                />
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="space-y-4">
          <h1 className="text-2xl font-semibold">{product.name}</h1>

          {/* PRICE DISPLAY */}
          {role === "admin" && (
            <div className="space-y-3 border rounded-lg p-4 bg-gray-50">
              <h3 className="font-semibold text-sm text-gray-700">Admin Pricing View</h3>

              {/* CUSTOMER PRICE */}
              <div>
                <p className="text-sm font-medium text-gray-600">Customer Price</p>
                <div className="flex items-center gap-3">
                  <span className="text-lg font-bold text-green-700">
                    ₹{pricing.customer.finalPrice}
                  </span>
                  {pricing.customer.discount > 0 && (
                    <>
                      <span className="line-through text-gray-400">
                        ₹{pricing.customer.price}
                      </span>
                      <span className="text-sm text-green-600">
                        ({pricing.customer.discount}% OFF)
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* WHOLESALE PRICE */}
              <div>
                <p className="text-sm font-medium text-gray-600">Wholesale Price</p>
                <div className="flex items-center gap-3">
                  <span className="text-lg font-bold text-orange-600">
                    ₹{pricing.wholesale.finalPrice}
                  </span>
                  {pricing.wholesale.discount > 0 && (
                    <>
                      <span className="line-through text-gray-400">
                        ₹{pricing.wholesale.price}
                      </span>
                      <span className="text-sm text-orange-600">
                        ({pricing.wholesale.discount}% OFF)
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {role === "wholesale" && (
            <div>
              <span className="text-2xl font-bold text-orange-600">
                ₹{pricing.wholesale.finalPrice}
              </span>

              {pricing.wholesale.discount > 0 && (
                <>
                  <span className="line-through text-gray-400 ml-3">
                    ₹{pricing.wholesale.price}
                  </span>
                  <span className="text-sm text-orange-600 ml-2">
                    ({pricing.wholesale.discount}% OFF)
                  </span>
                </>
              )}

              <p className="text-xs text-orange-600 mt-1">
                Wholesale price applied
              </p>
            </div>
          )}

          {role === "customer" && (
            <div>
              <span className="text-2xl font-bold text-green-700">
                ₹{pricing.customer.finalPrice}
              </span>

              {pricing.customer.discount > 0 && (
                <>
                  <span className="line-through text-gray-400 ml-3">
                    ₹{pricing.customer.price}
                  </span>
                  <span className="text-sm text-green-600 ml-2">
                    ({pricing.customer.discount}% OFF)
                  </span>
                </>
              )}
            </div>
          )}



          <p className="text-sm text-gray-600">
            Category: {product.category?.name}
          </p>

          <div className="flex items-center gap-3 text-sm">
            <span className="text-gray-600">Quantity</span>
            <div className="flex items-center border rounded-md overflow-hidden">
              <button
                onClick={() => handleQuantityChange(quantity - 1)}
                className="px-3 py-1 text-gray-700"
              >
                −
              </button>
              <span className="px-4">{quantity}</span>
              <button
                onClick={() => handleQuantityChange(quantity + 1)}
                className="px-3 py-1 text-gray-700"
              >
                +
              </button>
            </div>
          </div>
          <div className="flex gap-4 mt-4">
            <button
              onClick={() => {
                dispatch(
                  addToCart({
                    items: [
                      {
                        productId: product._id,
                        quantity: quantity,
                      },
                    ],
                  })
                );
              }}

              className="bg-[#2E8B57] text-white px-6 py-2 rounded-full"
            >
              Add to Cart
            </button>
            <button className="bg-green-100 hover:bg-green-200 cursor-pointer text-green-700 px-6 py-2 rounded-full text-sm font-medium">
              Buy it now
            </button>
          </div>
          <p className="text-gray-700 leading-relaxed">{product.description}</p>

          <div className="features-container flex items-center justify-between gap-6">
            <div className="feature-item flex flex-row items-center gap-2">
              <img src={Icon1} alt="Baked Snack" className="feature-icon mb-0" />
              <span className="feature-text font-semibold text-green-800">
                Hygiene Packaging
              </span>
            </div>

            <div className="feature-item flex flex-row items-center gap-2">
              <img src={Icon2} alt="High Fiber" className="feature-icon mb-0" />
              <span className="feature-text font-semibold text-green-800">
                HIGH FIBER
              </span>
            </div>

            <div className="feature-item flex flex-row items-center gap-2">
              <img src={Icon3} alt="No Preservatives" className="feature-icon mb-0" />
              <span className="feature-text font-semibold text-green-800">
                NO PRESERVATIVES
              </span>
            </div>
          </div>


          <div className="flex flex-wrap gap-3 items-center">
            <div className="flex items-center gap-2 bg-[#FBE7B2] text-black px-4 py-2 rounded-full text-sm font-medium">
              <span>🚚</span>
              <span>Fast Shipping</span>
            </div>

            <div className="flex items-center gap-2 bg-[#FBE7B2] text-black px-4 py-2 rounded-full text-sm font-medium">
              <span>🎧</span>
              <span>Instant Support</span>
            </div>

            <div className="flex items-center gap-2 bg-[#FBE7B2] text-black px-4 py-2 rounded-full text-sm font-medium">
              <span>📦</span>
              <span>COD Available</span>
            </div>
          </div>
        </div>
      </div>

      {/* REVIEWS SECTION - Mounted above Why Choose Us */}
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-xl p-6 mt-8">
        <ReviewList productId={product._id} />
      </div>

      {/* WHY CHOOSE */}
      <div className="bg-gradient-to-br  py-10 px-4 sm:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8">
          Why Choose magizhvadhanifoods?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {[
            "No preservative",
            "No chemicals",
            "No artificial colors",
            "Hygiene Packaging",
          ].map((text, i) => (
            <div
              key={i}
              className="bg-white border-2 border-green-500 rounded-xl p-5 flex items-center gap-4"
            >
              <CheckCircleFilled className="text-green-600 w-7 h-7" />
              <span className="font-semibold">{text}</span>
            </div>
          ))}
        </div>
      </div>
      <BestSeller />
    </div>
  );
};

export default SingleProduct;
