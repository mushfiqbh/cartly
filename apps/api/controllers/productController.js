import productModel from "../models/productModel.js";
import cloudinary from "../utils/cloudinary.js";
import fs from "fs";

const isCloudinaryUrl = (image) =>
  typeof image === "string" && image.startsWith("http");

const uploadImageBuffer = async (file, folder) => {
  const result = await cloudinary.uploader.upload(file.buffer, {
    folder,
    resource_type: "image",
  });
  return result.secure_url;
};

// add product
const addProduct = async (req, res) => {
  try {
    const imageUrl = req.file ? await uploadImageBuffer(req.file, "cartly/products") : null;
    if (!imageUrl) {
      return res.json({ success: false, message: "Image is required" });
    }

    const product = new productModel({
      name: req.body.name,
      desc: req.body.desc,
      price: req.body.price,
      category: req.body.category,
      image: imageUrl,
    });

    await product.save();
    res.json({ success: true, message: "Product Added" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error Occured" });
  }
};

// all products list
const listProducts = async (req, res) => {
  try {
    const products = await productModel.find({});
    res.json({ success: true, data: products });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error Occured" });
  }
};

const removeProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    const product = await productModel.findById(productId);
    if (!product) {
      return res.json({ success: false, message: "Product not found" });
    }

    if (isCloudinaryUrl(product.image)) {
      const publicId = product.image.split("/").pop().split(".")[0];
      await cloudinary.uploader.destroy(`cartly/products/${publicId}`, {
        resource_type: "image",
      });
    } else {
      fs.unlink(`uploads/${product.image}`, () => {});
    }

    await productModel.findByIdAndDelete(productId);

    res.json({ success: true, message: "Product Removed" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error Occured" });
  }
};

export { addProduct, listProducts, removeProduct };
