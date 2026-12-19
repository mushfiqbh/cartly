import express from "express";
import authMiddleware from "../middleware/auth.js";
import {
  addToCart,
  removeFromCart,
  getCart,
} from "../controllers/cartController.js";

const cartRouter = express.Router();

cartRouter.post("/", authMiddleware, addToCart);
cartRouter.delete("/:itemId", authMiddleware, removeFromCart);
cartRouter.get("/", authMiddleware, getCart);

export default cartRouter;
