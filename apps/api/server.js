import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import productRouter from "./routes/productRoute.js";
import categoryRouter from "./routes/categoryRoute.js";
import userRouter from "./routes/userRoute.js";
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";
import settingRouter from "./routes/settingRoute.js";

// app config
const app = express();
const PORT = process.env.PORT || 4000;

// middleware
app.use(express.json());
app.use(cors());

// database connection
mongoose.connect(process.env.DATABASE_URI).then(() => {
  console.log("Database connected on " + process.env.STATE + " environment");
});

// api endpoint
app.use("/images", express.static("uploads"));
app.use("/api/products", productRouter);
app.use("/api/categories", categoryRouter);
app.use("/api/users", userRouter);
app.use("/api/carts", cartRouter);
app.use("/api/orders", orderRouter);
app.use("/api/settings", settingRouter);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
