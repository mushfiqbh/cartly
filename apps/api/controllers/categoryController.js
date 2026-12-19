import categoryModel from "../models/categoryModel.js";
import productModel from "../models/productModel.js";
import cloudinary from "../utils/cloudinary.js";
import fs from "fs";

const isCloudinaryUrl = (image) =>
  typeof image === "string" && image.startsWith("http");

const uploadImageBuffer = async (file) => {
  const result = await cloudinary.uploader.upload(file.buffer, {
    folder: "cartly/categories",
    resource_type: "image",
  });
  return result.secure_url;
};

const deleteImage = async (image) => {
  if (!image) return;
  if (isCloudinaryUrl(image)) {
    const publicId = image.split("/").pop().split(".")[0];
    await cloudinary.uploader.destroy(`cartly/categories/${publicId}`, {
      resource_type: "image",
    });
  } else {
    fs.unlink(`uploads/${image}`, () => {});
  }
};

// all categories list
const listCategories = async (req, res) => {
  try {
    const categories = await categoryModel.find({}).sort({ label: 1 });
    res.json({ success: true, data: categories });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error Occured" });
  }
};

// add category
const addCategory = async (req, res) => {
  try {
    const label = (req.body.label || "").trim();
    if (!label) {
      return res.json({ success: false, message: "Label is required" });
    }

    const existing = await categoryModel.findOne({ label });
    if (existing) {
      return res.json({ success: false, message: "Category already exists" });
    }

    let image = "";
    if (req.file) {
      image = await uploadImageBuffer(req.file);
    }

    const category = new categoryModel({ label, image });
    await category.save();
    res.json({ success: true, message: "Category Added" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error Occured" });
  }
};

// update category
const updateCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const category = await categoryModel.findById(categoryId);
    if (!category) {
      return res.json({ success: false, message: "Category not found" });
    }

    const label = (req.body.label || "").trim();
    if (!label) {
      return res.json({ success: false, message: "Label is required" });
    }

    if (label !== category.label) {
      const existing = await categoryModel.findOne({ label });
      if (existing) {
        return res.json({ success: false, message: "Category already exists" });
      }
      // keep product.category in sync with the renamed label
      await productModel.updateMany(
        { category: category.label },
        { category: label }
      );
    }

    let image = category.image;
    if (req.file) {
      image = await uploadImageBuffer(req.file);
      await deleteImage(category.image);
    }

    category.label = label;
    category.image = image;
    await category.save();
    res.json({ success: true, message: "Category Updated" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error Occured" });
  }
};

// delete category
const removeCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const category = await categoryModel.findById(categoryId);
    if (!category) {
      return res.json({ success: false, message: "Category not found" });
    }

    const productCount = await productModel.countDocuments({
      category: category.label,
    });
    if (productCount > 0) {
      return res.json({
        success: false,
        message: `Cannot delete: ${productCount} product(s) use this category`,
      });
    }

    await deleteImage(category.image);
    await categoryModel.findByIdAndDelete(categoryId);
    res.json({ success: true, message: "Category Removed" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error Occured" });
  }
};

export { listCategories, addCategory, updateCategory, removeCategory };
