import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";
import { FiMinus, FiPlus } from "react-icons/fi";
import { FaRegStar, FaRegStarHalfStroke, FaStar } from "react-icons/fa6";

const BADGE_STYLES = {
  NEW: "bg-emerald-500 text-white",
  BESTSELLER: "bg-ink text-white",
  TRENDING: "bg-amber-500 text-white",
  SALE: "bg-red-500 text-white",
};

const Rating = (props) => {
  let full = Math.min(Math.floor(props.rating), 5);
  let half = props.rating - full > 0 ? 1 : 0;

  const stars = Array.from({ length: 5 }, (_, index) => {
    if (full) {
      full--;
      return <FaStar key={index} className="h-3.5 w-3.5" />;
    } else if (half) {
      half--;
      return <FaRegStarHalfStroke key={index} className="h-3.5 w-3.5" />;
    } else {
      return <FaRegStar key={index} className="h-3.5 w-3.5" />;
    }
  });

  return <div className="flex shrink-0 items-center gap-0.5 text-brand-500">{stars}</div>;
};

const ProductCard = ({ id, name, price, desc, image, rating, category, badge }) => {
  const {
    cartItems,
    addToCart,
    removeFromCart,
    getImageUrl,
  } = useContext(StoreContext);

  const qty = cartItems[id] || 0;

  return (
    <article className="group flex w-full flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-neutral-100/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-pop">
      {/* Image */}
      <div className="relative overflow-hidden bg-neutral-100">
        <img
          src={getImageUrl(image)}
          alt={name}
          loading="lazy"
          className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {badge && (
          <span
            className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${BADGE_STYLES[badge] || "bg-neutral-900 text-white"}`}
          >
            {badge}
          </span>
        )}

        {/* Add to cart */}
        {qty === 0 ? (
          <button
            onClick={() => addToCart(id)}
            className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-white/95 py-2 pl-3 pr-4 text-xs font-bold text-neutral-900 opacity-0 shadow-pop backdrop-blur-sm transition-all duration-300 hover:bg-brand-500 hover:text-white group-hover:opacity-100 max-sm:opacity-100"
          >
            <FiPlus className="h-3.5 w-3.5" />
            Add
          </button>
        ) : (
          <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-white py-1 pl-1 pr-1 shadow-pop">
            <button
              onClick={() => removeFromCart(id)}
              disabled={qty <= 1}
              aria-label="Decrease quantity"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 transition hover:bg-brand-500 hover:text-white disabled:invisible"
            >
              <FiMinus className="h-3 w-3" />
            </button>
            <span className="min-w-4 text-center text-xs font-bold text-neutral-900">
              {qty}
            </span>
            <button
              onClick={() => addToCart(id)}
              aria-label="Increase quantity"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 transition hover:bg-emerald-500 hover:text-white"
            >
              <FiPlus className="h-3 w-3" />
            </button>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-1.5 p-4 sm:p-5">
        {category && (
          <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
            {category}
          </span>
        )}
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[15px] font-semibold leading-snug text-neutral-900">
            {name}
          </h3>
          <Rating rating={rating} />
        </div>
        <p className="line-clamp-2 text-[13px] leading-relaxed text-neutral-500">
          {desc}
        </p>
        <p className="mt-auto pt-2 text-lg font-bold text-neutral-900">
          ${price}
        </p>
      </div>
    </article>
  );
};

export default ProductCard;
