import express from "express";
import { addProduct, listProducts, removeProduct } from "../controllers/productController.js";
import { adminMiddleware } from "../middleware/auth.js";
import multer from "multer";

const productRouter = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

productRouter.post("/", adminMiddleware, upload.single("image"), addProduct);
productRouter.get("/", listProducts);
productRouter.delete("/:productId", adminMiddleware, removeProduct);

export default productRouter;
