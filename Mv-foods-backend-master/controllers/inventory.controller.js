const Inventory = require("../models/Inventory.model");
const Product = require("../models/Product.model");

exports.updateStock = async (req, res) => {
  try {
    const { product, type, quantity, note } = req.body;

    if (!product || !["ADD", "REDUCE"].includes(type) || quantity <= 0) {
      return res.status(400).json({ message: "Invalid input" });
    }

    // Get or create inventory row (ONLY ONE)
    let inventory = await Inventory.findOne({ product });

    if (!inventory) {
      inventory = await Inventory.create({
        product,
        quantity: 0,
        performedBy: req.user?.id || req.user?._id,
      });
    }

    let newQuantity = inventory.quantity;

    if (type === "ADD") {
      newQuantity += quantity;
    } else {
      if (inventory.quantity < quantity) {
        return res.status(400).json({
          message: "Insufficient stock",
        });
      }
      newQuantity -= quantity;
    }

    // Update inventory
    inventory.quantity = newQuantity;
    inventory.note = note;
    inventory.performedBy = req.user?.id || req.user?._id;
    await inventory.save();

    // Sync product stock
    await Product.findByIdAndUpdate(product, {
      currentStock: newQuantity,
    });

    res.json({
      success: true,
      message: `Stock ${type === "ADD" ? "added" : "reduced"} successfully`,
      data: inventory,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



exports.getAllInventory = async (req, res) => {
  try {
    const inventory = await Inventory.aggregate([
      {
        $lookup: {
          from: "products",
          localField: "product",
          foreignField: "_id",
          as: "product",
        },
      },
      { $unwind: "$product" },

      // 🔥 FILTER OUT SOFT-DELETED PRODUCTS
      {
        $match: {
          "product.is_deleted": false,
        },
      },

      {
        $lookup: {
          from: "users",
          localField: "performedBy",
          foreignField: "_id",
          as: "performedBy",
        },
      },
      { $unwind: { path: "$performedBy", preserveNullAndEmptyArrays: true } },

      { $sort: { updatedAt: -1 } },

      {
        $project: {
          quantity: 1,
          note: 1,
          createdAt: 1,
          updatedAt: 1,
          "product._id": 1,
          "product.name": 1,
          "product.product_Code": 1,
          "product.currentStock": 1,
          "performedBy.name": 1,
          "performedBy.email": 1,
        },
      },
    ]);

    res.status(200).json({
      success: true,
      count: inventory.length,
      data: inventory,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

