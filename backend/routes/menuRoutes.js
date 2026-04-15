import express from "express";
import {
  getMenu, addMenuItem, updateMenuItem, deleteMenuItem
} from "../controllers/menuController.js";
import { verifyJWT } from "../middlewares/auth.js";
const router = express.Router();
router.get("/", getMenu);
router.post("/", verifyJWT, addMenuItem);
router.put("/:id", verifyJWT, updateMenuItem);
router.delete("/:id", verifyJWT, deleteMenuItem);
export default router;