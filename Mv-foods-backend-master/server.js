// ---------------------------------------------
//  LOAD ENV
// ---------------------------------------------
require("dotenv").config();

// ---------------------------------------------
//  IMPORTS
// ---------------------------------------------
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");
const cookieParser = require("cookie-parser");
// ---------------------------------------------
//  EXPRESS APP
// ---------------------------------------------
const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.CLIENT_URL, // e.g., "http://localhost:5173"
    credentials: true, // 🔹 allow cookies
  })
);

// ---------------------------------------------
//  HTTP SERVER + SOCKET.IO
// ---------------------------------------------
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL,
    methods: ["GET", "POST"],
  },
});

// Make socket.io available globally
global.io = io;

// ---------------------------------------------
//  SOCKET.IO EVENTS
// ---------------------------------------------
io.on("connection", (socket) => {
  console.log("⚡ Socket Connected:", socket.id);

  // Order updates
  socket.on("order:update", (data) => {
    io.emit("order:update", data);
  });

  // Food item availability (for dashboard)
  socket.on("menu:update", (data) => {
    io.emit("menu:update", data);
  });

  // Table status change
  socket.on("table:update", (data) => {
    io.emit("table:update", data);
  });

  socket.on("disconnect", () => {
    console.log("❌ Socket Disconnected:", socket.id);
  });
});

// ---------------------------------------------
//  MONGODB CONNECTION
// ---------------------------------------------
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

// ---------------------------------------------
//  ROUTES
// ---------------------------------------------
const userRoutes = require("./routes/userRoutes");
const bannerRoutes = require("./routes/banner.routes");
const categoriesRoutes = require("./routes/category.routes");
const productsRoutes = require("./routes/products.routes");
const inventoryRoutes = require("./routes/inventory.routes");
const cartRoutes = require("./routes/cart.routes");
const razorpayRoutes = require("./routes/razorpay.routes");
const shiprocketRoutes = require("./routes/shiprocket.routes");
const reviewRoutes = require("./routes/review.routes");
const companyProfileRoutes = require("./routes/companyProfile.routes");

const API_PREFIX = process.env.NODE_ENV === "development" ? "/api" : "";
app.use(`${API_PREFIX}/users`, userRoutes);
app.use(`${API_PREFIX}/banner`, bannerRoutes);
app.use(`${API_PREFIX}/categories`, categoriesRoutes);
app.use(`${API_PREFIX}/products`, productsRoutes);
app.use(`${API_PREFIX}/inventory`, inventoryRoutes);
app.use(`${API_PREFIX}/my-cart`, cartRoutes);
app.use(`${API_PREFIX}/razorpay`, razorpayRoutes);
app.use(`${API_PREFIX}/shipping`, shiprocketRoutes);
app.use(`${API_PREFIX}/reviews`, reviewRoutes);
app.use(`${API_PREFIX}/company-profile`, companyProfileRoutes);
// Default Route
app.get("/", (req, res) => {
  res.send("🔥 POS API Server Running with Socket.IO");
});
app.use("/api/uploads", express.static(path.join(__dirname, "uploads")));

// ---------------------------------------------
//  START SERVER
// ---------------------------------------------
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
