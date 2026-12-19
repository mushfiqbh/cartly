import express from "express";
import {
  listCategories,
  addCategory,
  updateCategory,
  removeCategory,
} from "../controllers/categoryController.js";
import { adminMiddleware } from "../middleware/auth.js";
import multer from "multer";

const categoryRouter = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

categoryRouter.get("/", listCategories);
categoryRouter.post("/", adminMiddleware, upload.single("image"), addCategory);
categoryRouter.put(
  "/:categoryId",
  adminMiddleware,
  upload.single("image"),
  updateCategory
);
categoryRouter.delete("/:categoryId", adminMiddleware, removeCategory);

export default categoryRouter;
