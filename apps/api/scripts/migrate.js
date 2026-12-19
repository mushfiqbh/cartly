import mongoose from "mongoose";
import "dotenv/config";
import productModel from "../models/productModel.js";
import categoryModel from "../models/categoryModel.js";

// Renames the legacy `foods` collection to `products` and seeds the
// `categories` collection from the distinct category values on products.
try {
  await mongoose.connect(process.env.DATABASE_URI);
  const db = mongoose.connection.db;

  const collections = await db.listCollections().toArray();
  const names = collections.map((c) => c.name);

  if (names.includes("foods") && !names.includes("products")) {
    await db.renameCollection("foods", "products");
    console.log("Renamed collection: foods -> products");
  } else if (names.includes("foods") && names.includes("products")) {
    console.log("Both foods and products exist; leaving collections untouched");
  } else {
    console.log("No legacy foods collection found");
  }

  const labels = await productModel.distinct("category");
  let seeded = 0;
  for (const label of labels) {
    if (!label) continue;
    const exists = await categoryModel.findOne({ label });
    if (!exists) {
      await categoryModel.create({ label, image: "" });
      seeded++;
    }
  }
  console.log(`Seeded ${seeded} categor${seeded === 1 ? "y" : "ies"}`);

  await mongoose.disconnect();
} catch (error) {
  console.error("Migration failed:", error.message);
  process.exit(1);
}
