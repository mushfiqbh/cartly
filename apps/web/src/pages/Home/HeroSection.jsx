import { useContext } from "react";
import { Link } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";
import { FiArrowRight, FiPackage, FiTruck, FiShield } from "react-icons/fi";

const HeroSection = () => {
  const { settings, productList, getImageUrl } = useContext(StoreContext);

  const heroImage =
    productList.find((p) => p.image)?.image || null;

  const perks = [
    { icon: FiTruck, label: "Free delivery over $50" },
    { icon: FiShield, label: "Secure checkout" },
    { icon: FiPackage, label: "Easy returns" },
  ];

  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 pb-14 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14 lg:px-8 lg:pb-20 lg:pt-20">
        {/* Copy */}
        <div className="relative z-10 flex flex-col items-start gap-6">
          <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-neutral-900 sm:text-5xl lg:text-6xl">
            {settings.hero_title}
          </h1>

          <p className="max-w-lg text-base leading-relaxed text-neutral-500 sm:text-lg">
            {settings.hero_subtitle}
          </p>
          
          <Link
            to="/#products"
            className="group inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:bg-brand-600 hover:shadow-brand-600/30"
          >
            {settings.hero_cta_primary}
            <FiArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link
            to="/?tab=new#products"
            className="rounded-full border border-neutral-300 bg-white px-7 py-3.5 text-sm font-semibold text-neutral-900 transition hover:border-neutral-900"
          >
            {settings.hero_cta_secondary}
          </Link>
        
          {perks.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500"
            >
              <Icon className="h-4 w-4 text-brand-500" />
              {label}
            </span>
          ))}
        </div>

        <div className="relative">
          <div className="absolute -left-6 -top-6 h-full w-full rounded-[2rem] bg-brand-100/70" aria-hidden="true" />
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-neutral-100 shadow-card sm:aspect-[5/4]">
            {heroImage ? (
              <img
                src={getImageUrl(heroImage)}
                alt="Featured products"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-50 to-amber-50 text-6xl font-extrabold text-brand-200">
                C+
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" aria-hidden="true" />
          </div>

          {/* Floating product chip */}
          {productList[1] && (
            <Link
              to="/#products"
              className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-pop transition hover:-translate-y-0.5 sm:left-8"
            >
              <img
                src={getImageUrl(productList[1].image)}
                alt={productList[1].name}
                className="h-12 w-12 rounded-xl object-cover"
                loading="lazy"
              />
              <span>
                <span className="block max-w-[140px] truncate text-xs font-semibold text-neutral-900">
                  {productList[1].name}
                </span>
                <span className="text-xs font-bold text-brand-600">
                  ${productList[1].price}
                </span>
              </span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
