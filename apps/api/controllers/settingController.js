import settingModel from "../models/settingModel.js";

const DEFAULT_SETTINGS = {
  hero_title: "Order Your Favorite Food",
  hero_subtitle:
    "From handcrafted burgers to fresh sushi — discover local restaurants, track your order live, and get it delivered hot to your door.",
  explore_title: "Explore Our Menu",
  footer_slogan:
    "Your favorite meals, delivered fast. Order from local restaurants and enjoy fresh food at your doorstep.",
  footer_address: "123 Food Street, Dhaka, Bangladesh",
  footer_email: "contact@cartly.com",
  footer_phone: "+880 1737 542444",
  social_facebook: "https://facebook.com",
  social_twitter: "https://twitter.com",
  social_linkedin: "https://linkedin.com",
};

// public settings (returned as a flat key -> value object)
const getSettings = async (req, res) => {
  try {
    const settings = await settingModel.find({});
    const data = { ...DEFAULT_SETTINGS };
    settings.forEach((s) => {
      data[s.key] = s.value;
    });
    res.json({ success: true, data });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error Occured" });
  }
};

// bulk update settings (admin)
const updateSettings = async (req, res) => {
  try {
    const updates = req.body;
    if (!updates || typeof updates !== "object" || Array.isArray(updates)) {
      return res.json({ success: false, message: "Invalid settings payload" });
    }

    for (const [key, value] of Object.entries(updates)) {
      if (typeof value !== "string") continue;
      await settingModel.findOneAndUpdate(
        { key },
        { value },
        { upsert: true, new: true }
      );
    }

    res.json({ success: true, message: "Settings Updated" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error Occured" });
  }
};

export { getSettings, updateSettings, DEFAULT_SETTINGS };
