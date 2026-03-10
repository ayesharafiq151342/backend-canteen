import express from "express";
import Order from "../models/Order.js";
import Product from "../models/Product.js";

const router = express.Router();

// POST /api/orders → place an order
router.post("/", async (req, res) => {
  const { userId, productId, quantity } = req.body || {};

  if (!userId || !productId) {
    return res.status(400).json({ message: "userId or productId missing" });
  }

  try {
    // Get product info
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    // Save order with product info
    const order = new Order({
      userId,
      productId,
      quantity,
      name: product.name,      // product name
      image: product.image,    // product image
      price: product.price,    // product price
    });

    await order.save();
    res.status(201).json({ message: "Order placed", order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// GET /api/orders/:userId → fetch all orders
router.get("/:userId", async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId });
    res.json({ orders });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

export default router;
