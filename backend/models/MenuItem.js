import mongoose from "mongoose";
const MenuItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  imageUrl: { type: String, required: true },
  available: { type: Boolean, default: true }
});
export default mongoose.model("MenuItem", MenuItemSchema);