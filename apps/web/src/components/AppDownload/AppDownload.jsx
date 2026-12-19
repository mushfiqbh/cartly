import React from "react";
import { assets } from "../../assets/assets";

const AppDownload = () => {
  return (
    <section
      id="app-download"
      className="mx-auto w-full max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-14 text-center sm:px-12">
        <div
          className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-brand-500/30 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative flex flex-col items-center gap-4">
          <span className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
            Mobile App
          </span>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Get the App for a Better Experience
          </h2>
          <p className="max-w-md text-sm text-white/60">
            Faster ordering, live tracking, and exclusive app-only deals.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
            <img
              src={assets.play_store}
              alt="Get it on Google Play"
              className="h-14 w-auto cursor-pointer rounded-xl transition duration-300 hover:scale-105 hover:shadow-lg"
            />
            <img
              src={assets.app_store}
              alt="Download on the App Store"
              className="h-14 w-auto cursor-pointer rounded-xl transition duration-300 hover:scale-105 hover:shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppDownload;
