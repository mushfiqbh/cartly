import express from "express";
import { getSettings, updateSettings } from "../controllers/settingController.js";
import { adminMiddleware } from "../middleware/auth.js";

const settingRouter = express.Router();

settingRouter.get("/", getSettings);
settingRouter.put("/", adminMiddleware, updateSettings);

export default settingRouter;
