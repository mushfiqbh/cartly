import React, { useContext } from "react";
import { assets } from "../../assets/assets";
import { StoreContext } from "../../context/StoreContext";

const Footer = () => {
  const { settings } = useContext(StoreContext);

  const socialLinks = [
    { key: "social_facebook", icon: assets.facebook_icon, label: "Facebook" },
    { key: "social_twitter", icon: assets.twitter_icon, label: "Twitter" },
    { key: "social_linkedin", icon: assets.linkedin_icon, label: "LinkedIn" },
  ];

  return (
    <footer id="footer" className="mt-16 bg-ink text-neutral-300">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr] lg:gap-16">
          <div className="flex flex-col items-start gap-4">
            <img src={assets.logo} alt="Cartly" className="h-9 w-auto" />
            <p className="max-w-sm text-sm leading-relaxed text-neutral-400">
              {settings.footer_slogan}
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.key}
                  href={settings[social.key] || "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-brand-500"
                >
                  <img
                    src={social.icon}
                    alt={social.label}
                    className="h-4 w-4"
                  />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-start gap-3">
            <h3 className="text-sm font-bold uppercase tracking-widest text-white">
              Company
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm text-neutral-400">
              <li className="cursor-pointer transition hover:text-white">Home</li>
              <li className="cursor-pointer transition hover:text-white">About Us</li>
              <li className="cursor-pointer transition hover:text-white">Delivery</li>
              <li className="cursor-pointer transition hover:text-white">Privacy Policy</li>
            </ul>
          </div>

          <div className="flex flex-col items-start gap-3">
            <h3 className="text-sm font-bold uppercase tracking-widest text-white">
              Get In Touch
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm text-neutral-400">
              <li className="cursor-pointer transition hover:text-white">
                {settings.footer_phone}
              </li>
              <li className="cursor-pointer transition hover:text-white">
                {settings.footer_email}
              </li>
              <li className="cursor-pointer transition hover:text-white">
                {settings.footer_address}
              </li>
            </ul>
          </div>
        </div>

        <hr className="my-10 border-neutral-800" />
        <p className="text-center text-xs text-neutral-500">
          Copyright 2024 @ cartly.com — All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
