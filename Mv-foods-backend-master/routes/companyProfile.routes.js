const express = require("express");
const router = express.Router();

const {
  upsertCompanyProfile,
  getMyCompanyProfile,
} = require("../controllers/companyProfile.controller");

const { upload, convertToWebP } = require("../middleware/upload");
const { auth } = require("../middleware/auth");
router.post(
  "/",
  auth,
  upload.single("companyProfile"),
  convertToWebP,
  upsertCompanyProfile
);

router.get("/me", auth,getMyCompanyProfile);

module.exports = router;
