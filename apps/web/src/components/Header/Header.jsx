import React, { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";

const Header = () => {
  const { settings } = useContext(StoreContext);

  return (
    <section className="relative mx-4 mt-6 overflow-hidden rounded-3xl sm:mx-6 lg:mx-8">
      <div className="absolute inset-0">
        <img
          src="/header_img.png"
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/10" />
      </div>

      <div className="relative flex min-h-[420px] flex-col items-start justify-end gap-5 p-8 sm:min-h-[480px] sm:p-12 lg:max-w-xl lg:p-16">
        <span className="animate-fade-in rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
          Fresh &amp; Fast Delivery
        </span>
        <h1 className="animate-fade-in text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
          {settings.hero_title}
        </h1>
        <p className="animate-fade-in max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
          {settings.hero_subtitle}
        </p>
        <a
          href="#explore-menu"
          className="animate-fade-in rounded-full bg-brand-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-600 hover:shadow-brand-600/40"
        >
          View Menu
        </a>
      </div>
    </section>
  );
};

export default Header;
