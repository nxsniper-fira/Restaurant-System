import Order from "../models/Order.js";
import MenuItem from "../models/MenuItem.js";
export const placeOrder = async (req, res, next) => {
  try {
    const { items, customer } = req.body;
    // Validate and calculate total
    let totalPrice = 0;
    for (const { menuItem, quantity } of items) {
      const item = await MenuItem.findById(menuItem);
      if (!item || !item.available) return res.status(400).json({ message: "Item not available" });
      totalPrice += item.price * quantity;
    }
    const order = await Order.create({ items, customer, totalPrice, status: "Pending" });
    req.io.emit("newOrder", order);
    res.json(order);
  } catch (error) {
    next(error);
  }
};
export const getOrders = async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 }).populate("items.menuItem");
  res.json(orders);
};
export const updateOrderStatus = async (req, res) => {
  const { status } = req.body;
  const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true }).populate("items.menuItem");
  req.io.emit("orderStatusUpdate", order);
  res.json(order);
};
export const getOrderAnalytics = async (req, res) => {
  const orders = await Order.find();
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalPrice, 0);
  res.json({ totalRevenue, orderCount: orders.length });
};