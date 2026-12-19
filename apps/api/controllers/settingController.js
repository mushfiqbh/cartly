import settingModel from "../models/settingModel.js";

const DEFAULT_SETTINGS = {
  hero_title: "Good things. Great finds. Every day.",
  hero_subtitle:
    "Discover everyday essentials, exciting new finds, and products worth coming back for.",
  hero_eyebrow: "THE EVERYDAY EDIT",
  hero_cta_primary: "Explore Collection",
  hero_cta_secondary: "Shop New Arrivals",
  announcement_text:
    "Free delivery on orders over $50 — use code CARTLY50 at checkout",
  announcement_link: "Shop now",
  explore_title: "Explore Your Favorites",
  explore_subtitle: "Find exactly what you're looking for.",
  products_title: "Popular Right Now",
  products_subtitle: "Products everyone is talking about.",
  promo_headline: "Everyday essentials, better prices.",
  promo_text:
    "Handpicked products at honest prices, refreshed every week.",
  promo_cta: "Shop the Edit",
  newsletter_title: "Good finds, straight to your inbox.",
  newsletter_text:
    "Get updates on new arrivals, exclusive offers, and products worth discovering.",
  footer_slogan:
    "Everyday essentials and exciting finds, delivered with care. CartlyPlus is your go-to destination for products worth coming back for.",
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
