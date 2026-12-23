const express = require("express");
const router = express.Router();
const { upload, convertToWebP } = require("../middleware/upload"); // destructure upload
const controller = require("../controllers/product.controller");
const { auth, optionalAuth } = require("../middleware/auth");
// Use upload.array for multiple images
router.post(
  "/",
  auth,
  upload.array("images", 5),
  convertToWebP,
  controller.createProduct
); // max 5 images
router.put(
  "/:id",
  auth,
  upload.array("images", 5),
  convertToWebP,
  controller.updateProduct
);

router.get("/", optionalAuth, controller.getProducts);
router.get("/:id", optionalAuth, controller.getProductById);
router.delete("/:id", controller.deleteProduct);

module.exports = router;
