import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, // make it required
    trim: true,     // remove extra spaces
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true, // optional: store email in lowercase
    trim: true,
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ["admin", "user"],
    default: "user"
  }
});

export default mongoose.models.User || mongoose.model("User", userSchema);
