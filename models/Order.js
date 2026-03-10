import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    productId: { type: String, required: true },
    quantity: { type: Number, default: 1 },
    name: { type: String },    // product name
    image: { type: String },   // product image
    price: { type: Number },   // product price
  },
  { timestamps: true }
);

export default mongoose.model("Order", OrderSchema);
