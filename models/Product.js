import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true }, // Product name
  price: { type: Number, required: true }, // Product price
  category: { 
    type: String, 
    enum: ["signature","snacks","drinks"], // only these values allowed
    default: "signature" 
  },
  image: { type: String, required: true }, // filename of uploaded image
});

export default mongoose.model("Product", productSchema);
