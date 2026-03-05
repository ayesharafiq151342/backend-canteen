import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { 
      type: String, 
      required: true 
    },

    description: {        // ✅ Added description field
      type: String,
      required: true,     // make false if you want optional
      trim: true
    },

    price: { 
      type: Number, 
      required: true 
    },

    category: { 
      type: String, 
      enum: ["signature", "snacks", "drinks"],
      default: "signature" 
    },

    image: { 
      type: String, 
      required: true 
    },
  },
  { timestamps: true }   // optional but recommended (createdAt, updatedAt)
);

export default mongoose.model("Product", productSchema);