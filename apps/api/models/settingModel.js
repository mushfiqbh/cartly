import mongoose from "mongoose";

const settingSchema = new mongoose.Schema({
  key: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  value: {
    type: String,
    default: "",
  },
});

const settingModel =
  mongoose.models.setting || mongoose.model("setting", settingSchema);
export default settingModel;
