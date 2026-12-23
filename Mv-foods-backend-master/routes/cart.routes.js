const express = require("express");
const router = express.Router();

const cartController = require("../controllers/cart.controller");
const { auth } = require("../middleware/auth");

// Add to cart
router.post("/add", auth, cartController.addToCart);

// Get cart
router.get("/", auth, cartController.getCart);

// Update quantity
router.put("/update", auth, cartController.updateCartItem);

// Remove item
router.delete("/remove/:productId", auth, cartController.removeFromCart);


module.exports = router;
