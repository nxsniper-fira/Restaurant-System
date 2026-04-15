import mongoose from "mongoose";
const OrderSchema = new mongoose.Schema({
  items: [
    {
      menuItem: { type: mongoose.Schema.Types.ObjectId, ref: "MenuItem", required: true },
      quantity: { type: Number, required: true },
    }
  ],
  totalPrice: { type: Number, required: true },
  customer: {
    name: String,
    phone: String,
    table: String
  },
  status: {
    type: String,
    enum: ["Pending", "Preparing", "Completed"],
    default: "Pending"
  },
  createdAt: { type: Date, default: Date.now }
});
export default mongoose.model("Order", OrderSchema);