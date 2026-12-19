import { assets } from "../../assets/assets";
import { StoreContext } from "../../context/StoreContext";
import React, { useContext } from "react";
import Rating from "./Rating";

const FoodItem = ({ id, name, price, desc, image, rating }) => {
  const { cartItems, addToCart, removeFromCart, getImageUrl } =
    useContext(StoreContext);

  return (
    <article className="animate-fade-in group flex w-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-neutral-100 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-neutral-200/60">
      <div className="relative">
        <img
          className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
          src={getImageUrl(image)}
          alt={name}
        />
        {!cartItems[id] ? (
          <button
            onClick={() => addToCart(id)}
            aria-label={`Add ${name} to cart`}
            className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-brand-500 text-white shadow-lg shadow-brand-500/40 transition hover:scale-110 hover:bg-brand-600"
          >
            <img src={assets.add_icon_white} alt="" className="h-5 w-5" />
          </button>
        ) : (
          <div className="absolute bottom-4 right-4 flex items-center gap-3 rounded-full bg-white px-2 py-1.5 shadow-lg">
            <button
              onClick={() => removeFromCart(id)}
              aria-label="Remove one"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-50 transition hover:bg-brand-100"
            >
              <img src={assets.remove_icon_red} alt="" className="h-4 w-4" />
            </button>
            <span className="min-w-4 text-center text-sm font-bold text-neutral-900">
              {cartItems[id]}
            </span>
            <button
              onClick={() => addToCart(id)}
              aria-label="Add one"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 transition hover:bg-emerald-100"
            >
              <img src={assets.add_icon_green} alt="" className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold text-neutral-900">{name}</h3>
          <Rating rating={rating} />
        </div>
        <p className="line-clamp-2 text-sm leading-relaxed text-neutral-500">
          {desc}
        </p>
        <p className="mt-2 text-xl font-bold text-brand-500">${price}</p>
      </div>
    </article>
  );
};

export default FoodItem;
