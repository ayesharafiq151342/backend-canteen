// routes/orders.js
import express from "express";
import Order from "../models/Order.js";
import Product from "../models/Product.js"; // optional if you want product details

const router = express.Router();

// GET orders by user
router.get("/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    // fetch orders
    const orders = await Order.find({ userId }).sort({ createdAt: -1 });

    // Optional: populate product details
    // const orders = await Order.find({ userId }).populate('productId');

    res.json({ orders });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
