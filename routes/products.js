import express from "express";
import multer from "multer";
import Product from "../models/Product.js";
import path from "path";

const router = express.Router();

// Multer setup to store images in /uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "./uploads"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// ✅ GET all products
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// ✅ POST add product
router.post("/", upload.single("image"), async (req, res) => {
  const { name, price, category,description  } = req.body;
  const image = req.file.filename;

  const product = new Product({ name, price, category, image  ,description });
  await product.save();
  res.json({ message: "Product added", product });
});

// ✅ DELETE product
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  await Product.findByIdAndDelete(id);
  res.json({ message: "Product deleted" });
});

// ✅ PUT edit product
router.put("/:id", upload.single("image"), async (req, res) => {
  const { id } = req.params;
  const { name, price, category } = req.body;
  const updateData = { name, price, category };

  if (req.file) updateData.image = req.file.filename;

  const product = await Product.findByIdAndUpdate(id, updateData, { new: true });
  res.json({ message: "Product updated", product });
});

export default router;