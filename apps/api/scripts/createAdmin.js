import mongoose from "mongoose";
import bcrypt from "bcrypt";
import "dotenv/config";
import userModel from "../models/userModel.js";

const [email, password, name = "Admin"] = process.argv.slice(2);

if (!email || !password) {
  console.error("Usage: node scripts/createAdmin.js <email> <password> [name]");
  process.exit(1);
}

try {
  await mongoose.connect(process.env.DATABASE_URI);

  const existing = await userModel.findOne({ email });
  if (existing) {
    existing.role = "admin";
    await existing.save();
    console.log(`Promoted existing user ${email} to admin`);
  } else {
    const salt = await bcrypt.genSalt(10);
    await userModel.create({
      name,
      email,
      password: await bcrypt.hash(password, salt),
      role: "admin",
    });
    console.log(`Admin user created for ${email}`);
  }

  await mongoose.disconnect();
} catch (error) {
  console.error("Failed to create admin:", error.message);
  process.exit(1);
}
