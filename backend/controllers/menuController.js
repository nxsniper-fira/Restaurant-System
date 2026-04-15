import MenuItem from "../models/MenuItem.js";
export const getMenu = async (req, res) => {
  const items = await MenuItem.find();
  res.json(items);
};
export const addMenuItem = async (req, res) => {
  const { name, price, imageUrl, available } = req.body;
  const item = await MenuItem.create({ name, price, imageUrl, available });
  res.json(item);
};
export const updateMenuItem = async (req, res) => {
  const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(item);
};
export const deleteMenuItem = async (req, res) => {
  await MenuItem.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};