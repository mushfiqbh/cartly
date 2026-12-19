import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { StoreContext } from "../../../context/StoreContext";

const inputClass =
  "w-full rounded-lg border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100";

const labelClass = "mb-1.5 block text-sm font-medium text-neutral-600";

const textareaClass = `${inputClass} min-h-[90px] resize-y`;

const SECTIONS = [
  {
    title: "Announcement Bar",
    fields: [
      { key: "announcement_text", label: "Announcement Text", type: "text" },
      { key: "announcement_link", label: "Link Label", type: "text" },
    ],
  },
  {
    title: "Hero Section",
    fields: [
      { key: "hero_eyebrow", label: "Eyebrow Label", type: "text" },
      { key: "hero_title", label: "Title", type: "text" },
      { key: "hero_subtitle", label: "Subtitle", type: "textarea" },
      { key: "hero_cta_primary", label: "Primary Button", type: "text" },
      { key: "hero_cta_secondary", label: "Secondary Button", type: "text" },
    ],
  },
  {
    title: "Explore Section",
    fields: [
      { key: "explore_title", label: "Title", type: "text" },
      { key: "explore_subtitle", label: "Subtitle", type: "text" },
    ],
  },
  {
    title: "Products Section",
    fields: [
      { key: "products_title", label: "Title", type: "text" },
      { key: "products_subtitle", label: "Subtitle", type: "text" },
    ],
  },
  {
    title: "Promotional Banner",
    fields: [
      { key: "promo_headline", label: "Headline", type: "text" },
      { key: "promo_text", label: "Text", type: "textarea" },
      { key: "promo_cta", label: "Button Label", type: "text" },
    ],
  },
  {
    title: "Newsletter",
    fields: [
      { key: "newsletter_title", label: "Title", type: "text" },
      { key: "newsletter_text", label: "Text", type: "textarea" },
    ],
  },
  {
    title: "Footer",
    fields: [
      { key: "footer_slogan", label: "Slogan / Tagline", type: "textarea" },
      { key: "footer_address", label: "Address", type: "text" },
      { key: "footer_email", label: "Email", type: "text" },
      { key: "footer_phone", label: "Phone", type: "text" },
    ],
  },
  {
    title: "Social Links",
    fields: [
      { key: "social_facebook", label: "Facebook URL", type: "text" },
      { key: "social_twitter", label: "Twitter URL", type: "text" },
      { key: "social_linkedin", label: "LinkedIn URL", type: "text" },
    ],
  },
];

const Settings = () => {
  const { url, token, settings, fetchSettings } = useContext(StoreContext);
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const response = await axios.put(url + "/api/settings", form, {
        headers: { token },
      });
      if (response.data.success) {
        toast.success(response.data.message);
        await fetchSettings();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error("Error Occured");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="w-full p-4 text-neutral-700 sm:p-8 lg:p-10">
      <h2 className="mb-6 text-xl font-bold text-neutral-900">Site Settings</h2>

      <form
        onSubmit={handleSubmit}
        className="flex max-w-2xl flex-col gap-6 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-100 sm:p-8"
      >
        {SECTIONS.map((section) => (
          <div key={section.title} className="flex flex-col gap-4">
            <h3 className="border-b border-neutral-100 pb-2 text-sm font-bold uppercase tracking-widest text-neutral-400">
              {section.title}
            </h3>
            {section.fields.map((field) => (
              <div key={field.key}>
                <label className={labelClass}>{field.label}</label>
                {field.type === "textarea" ? (
                  <textarea
                    value={form[field.key] ?? ""}
                    onChange={(e) => handleChange(field.key, e.target.value)}
                    className={textareaClass}
                    rows={3}
                  />
                ) : (
                  <input
                    value={form[field.key] ?? ""}
                    onChange={(e) => handleChange(field.key, e.target.value)}
                    type="text"
                    className={inputClass}
                  />
                )}
              </div>
            ))}
          </div>
        ))}

        <button
          type="submit"
          disabled={saving}
          className="w-fit rounded-xl bg-neutral-900 px-8 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800 active:scale-[0.98] disabled:opacity-60"
        >
          {saving ? "SAVING..." : "SAVE SETTINGS"}
        </button>
      </form>
    </div>
  );
};

export default Settings;
