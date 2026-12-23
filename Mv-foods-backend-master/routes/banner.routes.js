const express = require("express");
const router = express.Router();
const { upload,convertToWebP } = require("../middleware/upload"); // destructure upload
const bannerController = require("../controllers/banner.controller");

// Upload three images with different field names
const uploadFields = upload.fields([
  { name: "mobile", maxCount: 1 },
  { name: "tablet", maxCount: 1 },
  { name: "desktop", maxCount: 1 },
]);

router.post("/", uploadFields,convertToWebP, bannerController.createBanner);
router.get("/", bannerController.getBanners);
router.get("/:id", bannerController.getBannerById);
router.put("/:id", uploadFields,convertToWebP, bannerController.updateBanner);
router.delete("/:id", bannerController.deleteBanner);

module.exports = router;
