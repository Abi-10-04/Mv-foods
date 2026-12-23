// routes/userRoutes.js

const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  getMe,
  logoutUser,
} = require("../controllers/userController");

const { auth, allowRoles } = require("../middleware/auth");
router.get("/data/me", auth, getMe);
// PUBLIC ROUTES
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", auth, logoutUser);

// PROTECTED ROUTES
router.get("/", auth, allowRoles("admin"), getUsers);
router.get("/:userId", auth, getUserById);

router.put("/:userId", auth, allowRoles("admin"), updateUser);
router.delete("/:userId", auth, allowRoles("admin"), deleteUser);

module.exports = router;
