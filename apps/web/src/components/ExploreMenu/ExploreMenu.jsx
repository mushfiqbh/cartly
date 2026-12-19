import React, { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";

const ExploreMenu = ({ category, setCategory }) => {
  const { categoryList, getImageUrl, settings } = useContext(StoreContext);

  return (
    <section
      id="explore-menu"
      className="mx-auto w-full max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="mb-8 flex flex-col gap-3">
        <h2 className="text-3xl font-bold tracking-tight text-neutral-900">
          {settings.explore_title}
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-neutral-500 sm:text-base">
          Browse every craving — from crispy rolls and hearty pasta to sweet
          desserts. Pick a category and find your next favorite dish.
        </p>
      </div>

      {categoryList.length > 0 && (
        <div className="flex gap-6 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-8">
          {categoryList.map((item) => {
            const active = category === item.label;
            return (
              <button
                key={item._id}
                onClick={() =>
                  setCategory((prev) =>
                    prev === item.label ? "All" : item.label
                  )
                }
                className="group flex w-24 shrink-0 flex-col items-center gap-2.5 sm:w-28"
              >
                <span
                  className={`rounded-full p-1 transition-all duration-200 ${
                    active
                      ? "bg-brand-500 ring-4 ring-brand-100"
                      : "bg-white shadow-sm ring-1 ring-neutral-200 group-hover:ring-brand-300"
                  }`}
                >
                  {item.image ? (
                    <img
                      src={getImageUrl(item.image)}
                      alt={item.label}
                      className="h-20 w-20 rounded-full object-cover sm:h-24 sm:w-24"
                    />
                  ) : (
                    <span className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-50 text-2xl font-bold text-brand-500 sm:h-24 sm:w-24">
                      {item.label.charAt(0).toUpperCase()}
                    </span>
                  )}
                </span>
                <span
                  className={`text-sm font-medium transition-colors ${
                    active ? "text-brand-600" : "text-neutral-600"
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <hr className="mt-10 border-neutral-200" />
    </section>
  );
};

export default ExploreMenu;
