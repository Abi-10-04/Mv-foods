import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function CheckoutPage() {
  const { items: cartItems, totalAmount } = useSelector((state) => state.cart);
  const cartCount = cartItems.reduce((acc, item) => acc + (item.cartQuantity || 0), 0);

  return (
    <div className="min-h-screen bg-[#FAF8F2] py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center text-green-800">Checkout</h1>

        {cartItems.length === 0 ? (
          <div className="text-center p-10 bg-white rounded-xl shadow-md">
            <p className="text-lg text-gray-600 mb-4">Your cart is empty.</p>
            <Link to="/" className="text-green-600 font-bold hover:underline">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-xl overflow-hidden">
            <div className="p-6 border-b bg-green-50">
              <h2 className="text-xl font-semibold">Order Summary</h2>
              <p className="text-gray-600">{cartCount} Items</p>
            </div>

            <div className="divide-y">
              {cartItems.map((item) => {
                const product = item.product || {};
                const productId = product._id || (typeof item.product === 'string' ? item.product : "unknown");
                const qty = item.cartQuantity || 0;
                const price = item.price?.finalPrice || 0;
                // API provides subtotal, or we calc fallback
                const itemTotal = item.subtotal || (price * qty);

                if (!product.name && !product.images) return null;

                return (
                  <div key={productId} className="p-4 flex items-center gap-4 hover:bg-gray-50 transition-colors">
                    <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={product.images?.[0]?.url || "/placeholder.png"}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1">
                      <h3 className="font-bold text-lg text-gray-800">{product.name || "Unknown Product"}</h3>
                      <p className="text-xs text-gray-500">ID: {productId}</p>
                      <p className="text-sm text-gray-600">Quantity: <span className="font-semibold">{qty}</span></p>
                    </div>

                    <div className="text-right">
                      <p className="font-bold text-lg text-green-700">₹{itemTotal}</p>
                      <p className="text-xs text-gray-500">Unit: ₹{price}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="p-6 bg-gray-50 border-t">
              <div className="flex justify-between items-center text-xl font-bold text-gray-800 mb-6">
                <span>Total Amount</span>
                <span>₹{totalAmount}</span>
              </div>

              <button className="w-full bg-[#2E8B57] text-white py-4 rounded-lg font-bold text-lg shadow-lg hover:brightness-110 transition-all">
                Proceed to Payment
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}