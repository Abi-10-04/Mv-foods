const Cart = require("../models/Cart.model");
const Product = require("../models/Product.model");
const Inventory = require("../models/Inventory.model");
const calculatePriceByRole = (product, role) => {
  const wholesalePrice = product.price?.wholesale_price || 0;
  const customerPrice = product.price?.customer_price || 0;

  const wholesaleDiscount = product.wholesale_discount || 0;
  const customerDiscount = product.customer_discount || 0;

  let basePrice = 0;
  let discount = 0;

  if (role === "wholesale") {
    basePrice = wholesalePrice;
    discount = wholesaleDiscount;
  } else {
    basePrice = customerPrice;
    discount = customerDiscount;
  }

  const finalPrice = basePrice - (basePrice * discount) / 100;

  return {
    role,
    basePrice,
    discount,
    finalPrice,
  };
};

/**
 * ➕ ADD TO CART
 */
exports.addToCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { items } = req.body;

    if (!items || !items.length) {
      return res.status(400).json({ message: "Items required" });
    }

    const { productId, quantity } = items[0];

    // ❌ Quantity validation
    if (!quantity || quantity <= 0) {
      return res.status(400).json({
        message: "Quantity must be greater than 0",
      });
    }

    // 🔎 Validate product
    const product = await Product.findOne({
      _id: productId,
      isActive: true,
      is_deleted: false,
    });

    if (!product) {
      return res.status(404).json({ message: "Product not available" });
    }

    // 🔎 Check inventory
    const inventory = await Inventory.findOne({ product: productId });

    if (!inventory) {
      return res.status(400).json({
        message: "Inventory not found",
        availableStock: 0,
      });
    }

    // ❌ STRICT BLOCK (your exact requirement)
    if (quantity > inventory.quantity) {
      return res.status(400).json({
        message: "Requested quantity exceeds available stock",
        requested: quantity,
        availableStock: inventory.quantity,
      });
    }

    // 🔎 Find cart
    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
      cart = new Cart({
        user: userId,
        items: [{ product: productId, quantity }],
      });
    } else {
      // ❌ BLOCK if product already exists
      const exists = cart.items.find((i) => i.product.toString() === productId);

      if (exists) {
        return res.status(409).json({
          message: "Product already added to cart",
        });
      }

      cart.items.push({ product: productId, quantity });
    }

    await cart.save();

    return res.status(201).json({
      success: true,
      message: "Item added to cart",
      cart,
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

/**
 * 🛒 GET CART (Auto subtotal & total)
 */
exports.getCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const role = req.user.role;

    const cart = await Cart.findOne({ user: userId }).populate({
      path: "items.product",
      populate: { path: "category", select: "name slug" },
    });

    if (!cart) return res.json({ success: true, items: [], totalAmount: 0 });

    // 🔥 Remove inactive/deleted products from cart dynamically
    cart.items = cart.items.filter(
      (item) =>
        item.product &&
        item.product.isActive !== false &&
        item.product.is_deleted !== true
    );

    await cart.save();

    const items = cart.items.map((item) => {
      const product = item.product.toObject();
      const priceInfo = calculatePriceByRole(product, role);

      // Remove internal fields
      delete product.price;
      delete product.customer_discount;
      delete product.wholesale_discount;

      return {
        product,
        cartQuantity: item.quantity,
        price: priceInfo,
        subtotal: priceInfo.finalPrice * item.quantity,
      };
    });

    const totalAmount = items.reduce((sum, i) => sum + i.subtotal, 0);

    res.json({ success: true, items, totalAmount });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * ❌ REMOVE ITEM FROM CART
 */
exports.removeFromCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId } = req.params;

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== productId
    );

    await cart.save();

    res.json({
      success: true,
      message: "Item removed from cart",
      cart,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * 🔄 UPDATE CART ITEM QUANTITY
 */
exports.updateCartItem = async (req, res) => {
  try {
    const userId = req.user.id;
    const role = req.user.role;
    const { productId, quantity } = req.body;

    const inventory = await Inventory.findOne({ product: productId });

    if (!inventory || inventory.quantity < quantity) {
      return res.status(400).json({
        message: "Insufficient stock",
        availableStock: inventory?.quantity || 0,
      });
    }

    const cart = await Cart.findOne({ user: userId }).populate({
      path: "items.product",
      populate: { path: "category", select: "name slug" },
    });

    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const item = cart.items.find((i) => i.product._id.toString() === productId);
    if (!item) return res.status(404).json({ message: "Item not in cart" });

    item.quantity = quantity;
    await cart.save();

    const items = cart.items.map((i) => {
      const product = i.product.toObject();
      const priceInfo = calculatePriceByRole(product, role);

      delete product.price;
      delete product.customer_discount;
      delete product.wholesale_discount;

      return {
        product,
        cartQuantity: i.quantity,
        price: priceInfo,
        subtotal: priceInfo.finalPrice * i.quantity,
      };
    });

    const totalAmount = items.reduce((sum, i) => sum + i.subtotal, 0);

    res.json({ success: true, message: "Cart updated", items, totalAmount });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
