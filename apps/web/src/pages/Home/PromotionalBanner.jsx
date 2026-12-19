import { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import { FiArrowRight, FiTag } from "react-icons/fi";

const PromotionalBanner = () => {
  const { settings, productList, getImageUrl } = useContext(StoreContext);

  const sideImages = productList.slice(2, 5);

  return (
    <section id="offers" className="mx-auto w-full max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[2rem] bg-ink">
        {/* Decorative blobs */}
        <div
          className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand-500/25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-amber-400/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative grid items-center gap-10 px-8 py-14 sm:px-12 lg:grid-cols-[1.2fr_1fr] lg:px-16 lg:py-20">
          <div className="flex flex-col items-start gap-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-amber-300 backdrop-blur-sm">
              <FiTag className="h-3.5 w-3.5" />
              Limited Time
            </span>
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              {settings.promo_headline}
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-white/60 sm:text-base">
              {settings.promo_text}
            </p>
            <a
              href="#products"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("products")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group mt-2 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-neutral-900 transition hover:bg-amber-300"
            >
              {settings.promo_cta}
              <FiArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>

          {/* Image collage */}
          <div className="relative hidden h-72 items-center justify-center lg:flex">
            {sideImages.map((item, i) => {
              const offsets = [
                "-translate-x-16 -translate-y-6 rotate-[-6deg]",
                "translate-x-10 translate-y-4 rotate-[4deg]",
                "-translate-x-4 translate-y-10 rotate-[-2deg]",
              ];
              return (
                <img
                  key={item._id}
                  src={getImageUrl(item.image)}
                  alt={item.name}
                  loading="lazy"
                  className={`absolute h-44 w-36 rounded-2xl border-4 border-white/10 object-cover shadow-2xl transition-transform duration-500 hover:scale-105 ${offsets[i % 3]}`}
                  style={{ zIndex: i === 1 ? 3 : 2 - i * 0.1 }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromotionalBanner;
