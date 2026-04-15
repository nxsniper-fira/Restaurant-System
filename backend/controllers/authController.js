import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
export const login = async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });
  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) return res.status(401).json({ message: "Invalid credentials" });
  const token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "2d" }
  );
  res.json({ token });
};
// Bootstrap admin
export const createAdmin = async (req, res) => {
  if (process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD) {
    const existing = await User.findOne({ username: process.env.ADMIN_USERNAME });
    if (existing) return res.json({ message: "Admin already exists" });
    const hash = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
    const user = await User.create({
      username: process.env.ADMIN_USERNAME,
      passwordHash: hash
    });
    res.json({ message: "Admin created", username: user.username });
  } else {
    res.status(400).json({ message: "Missing env" });
  }
};