const express = require("express");
const router = express.Router();
const { upload,convertToWebP } = require("../middleware/upload"); // destructure upload

const {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} = require("../controllers/category.controller");

// CRUD Routes
router.post(
  "/",
  upload.single("category"), // 🔥 multer
  convertToWebP,
  createCategory
);

router.get("/", getAllCategories);
router.get("/:id", getCategoryById);

router.put(
  "/:id",
  upload.single("category"), // 🔥 multer
  convertToWebP,
  updateCategory
);

router.delete("/:id", deleteCategory);

module.exports = router;
