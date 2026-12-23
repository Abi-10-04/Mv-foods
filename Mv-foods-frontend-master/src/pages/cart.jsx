
import {
  MinusOutlined,
  PlusOutlined,
  DeleteOutlined,
} from "@ant-design/icons";

import { useDispatch, useSelector } from "react-redux";

import {
  updateCartItem,
  removeCartItem,
} from "../store/slices/cart.slice";

import {
  Form,
  Input,
  Button,
  Card,
  message,
} from "antd";

import { Link, useNavigate } from "react-router-dom";

export default function CartPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form] = Form.useForm();

  const { items: cartItems, totalAmount: subtotal } = useSelector(
    (state) => state.cart
  );

  const shippingCharge = 40;
  const total = subtotal + shippingCharge;

  // ---------------- UPDATE QUANTITY ----------------

  const handleUpdateQuantity = (item, change) => {
    const qty = item.cartQuantity || 1;
    const newQty = qty + change;

    if (newQty < 1) return;

    dispatch(
      updateCartItem({
        productId: item.product._id,
        quantity: newQty,
      })
    );
  };

  // ---------------- REMOVE ITEM ----------------

  const handleRemoveItem = (productId) => {
    dispatch(removeCartItem({ productId }));
  };

  // ---------------- CHECKOUT VALIDATION ----------------

  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      message.warning("Your cart is empty!");
      return;
    }

    try {
      // Validate all mandatory fields
      const values = await form.validateFields();

      // Trim customer input values
      const customerDetails = {
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        city: values.city.trim(),
        state: values.state.trim(),
        pinCode: values.pinCode.trim(),
        address: values.address.trim(),
      };

      // Navigate only after successful validation
      navigate("/checkout", {
        state: {
          customerDetails,
        },
      });
    } catch (error) {
      // Validation failed: remain on cart page
      console.log("Checkout validation failed:", error);
    }
  };

  return (
    <div className="max-w-7xl bg-[#FAF8F2] mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">

      {/* ------------ LEFT SIDE CART ITEMS ------------- */}

      <div className="lg:col-span-2">

        <h2 className="text-2xl font-extrabold mb-4 text-[#2E8B57]">
          🛍️ Your Cart
        </h2>

        {cartItems.length === 0 && (
          <p className="text-gray-600">
            Your cart is empty.
          </p>
        )}

        {cartItems.map((item) => {
          const product = item.product;
          const price = item.price?.finalPrice || 0;
          const qty = item.cartQuantity || 1;

          return (
            <Card
              key={product._id}
              className="mb-3 border rounded-xl"
              style={{
                borderColor: "#2E8B57",
                boxShadow: "0 6px 18px rgba(46,139,87,0.25)",
                background: "linear-gradient(135deg,#ffffff,#f3fff7)",
              }}
              hoverable
            >
              <div className="flex gap-4">

                <Link
                  to={`/${product?.category?.name}/${encodeURIComponent(
                    product?.name || ""
                  )}`}
                  state={{ productId: product?._id }}
                >
                  <img
                    src={product.images?.[0]?.url}
                    alt={product.name}
                    className="w-24 h-24 object-cover rounded-lg border cursor-pointer"
                    style={{ borderColor: "#2E8B57" }}
                  />
                </Link>

                <div className="flex-1">

                  <h3 className="font-bold text-lg text-gray-800">
                    {product.name}
                  </h3>

                  <p className="text-[#2E8B57] font-semibold text-md">
                    ₹{price}
                  </p>

                  <div className="flex items-center gap-3 mt-3">

                    <Button
                      shape="circle"
                      icon={<MinusOutlined />}
                      onClick={() =>
                        handleUpdateQuantity(item, -1)
                      }
                      style={{
                        borderColor: "#2E8B57",
                        color: "#2E8B57",
                      }}
                    />

                    <span className="font-semibold text-lg">
                      {qty}
                    </span>

                    <Button
                      shape="circle"
                      icon={<PlusOutlined />}
                      onClick={() =>
                        handleUpdateQuantity(item, 1)
                      }
                      style={{
                        backgroundColor: "#2E8B57",
                        color: "#fff",
                        borderColor: "#2E8B57",
                      }}
                    />

                    <Button
                      danger
                      icon={<DeleteOutlined />}
                      onClick={() =>
                        handleRemoveItem(product._id)
                      }
                      style={{
                        borderRadius: "12px",
                      }}
                    >
                      Remove
                    </Button>

                  </div>
                </div>
              </div>
            </Card>
          );
        })}

      </div>

      {/* ------------ RIGHT SIDE ADDRESS / SUMMARY ------------- */}

      <div>

        <Card
          title="Enter Details"
          style={{
            borderColor: "#2E8B57",
            boxShadow: "0 6px 18px rgba(46,139,87,0.25)",
            borderRadius: 16,
            background: "linear-gradient(135deg,#ffffff,#f2fff6)",
          }}
          headStyle={{
            color: "#2E8B57",
            fontWeight: "bold",
            fontSize: "18px",
          }}
        >

          {/* ------------ CUSTOMER DETAILS FORM ------------- */}

          <Form
            form={form}
            layout="vertical"
            requiredMark={true}
            scrollToFirstError
          >

            {/* FULL NAME */}

            <Form.Item
              label="Full Name"
              name="fullName"
              rules={[
                {
                  required: true,
                  whitespace: true,
                  message: "Please enter your full name!",
                },
              ]}
            >
              <Input
                placeholder="Full Name"
                maxLength={100}
              />
            </Form.Item>

            {/* EMAIL */}

            <Form.Item
              label="Email"
              name="email"
              rules={[
                {
                  required: true,
                  whitespace: true,
                  message: "Please enter your email!",
                },
                {
                  type: "email",
                  message: "Please enter a valid email address!",
                },
              ]}
            >
              <Input
                placeholder="Email"
              />
            </Form.Item>

            {/* PHONE NUMBER */}

            <Form.Item
              label="Phone Number"
              name="phone"
              rules={[
                {
                  required: true,
                  whitespace: true,
                  message: "Please enter your phone number!",
                },
                {
                  pattern: /^[6-9]\d{9}$/,
                  message: "Please enter a valid 10-digit Indian mobile number!",
                },
              ]}
            >
              <Input
                placeholder="Phone Number"
                maxLength={10}
              />
            </Form.Item>

            {/* CITY */}

            <Form.Item
              label="City"
              name="city"
              rules={[
                {
                  required: true,
                  whitespace: true,
                  message: "Please enter your city!",
                },
              ]}
            >
              <Input
                placeholder="City"
              />
            </Form.Item>

            {/* STATE */}

            <Form.Item
              label="State"
              name="state"
              rules={[
                {
                  required: true,
                  whitespace: true,
                  message: "Please enter your state!",
                },
              ]}
            >
              <Input
                placeholder="State"
              />
            </Form.Item>

            {/* PIN CODE */}

            <Form.Item
              label="PIN Code"
              name="pinCode"
              rules={[
                {
                  required: true,
                  whitespace: true,
                  message: "Please enter your PIN code!",
                },
                {
                  pattern: /^[1-9][0-9]{5}$/,
                  message: "Please enter a valid 6-digit PIN code!",
                },
              ]}
            >
              <Input
                placeholder="PIN Code"
                maxLength={6}
              />
            </Form.Item>

            {/* ADDRESS */}

            <Form.Item
              label="Address"
              name="address"
              rules={[
                {
                  required: true,
                  whitespace: true,
                  message: "Please enter your full address!",
                },
              ]}
            >
              <Input.TextArea
                rows={3}
                placeholder="Full Address"
                maxLength={500}
              />
            </Form.Item>

          </Form>

          {/* ------------ PRICE SUMMARY ------------- */}

          <div className="border-t pt-3 mt-3 space-y-1 text-sm">

            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div className="flex justify-between">
              <span>Shipping</span>
              <span>₹{shippingCharge}</span>
            </div>

            <div className="flex justify-between font-bold text-lg pt-2 text-[#2E8B57]">
              <span>Total</span>
              <span>₹{total}</span>
            </div>

          </div>

          {/* ------------ PROCEED TO CHECKOUT ------------- */}

          <Button
            type="primary"
            block
            size="large"
            className="mt-3"
            onClick={handleCheckout}
            disabled={cartItems.length === 0}
            style={{
              backgroundColor: "#2E8B57",
              borderColor: "#2E8B57",
              borderRadius: 12,
            }}
          >
            Proceed to Checkout
          </Button>

        </Card>

      </div>

    </div>
  );
}
