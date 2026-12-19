import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { StoreContext } from "../context/StoreContext";
import { FiMinus, FiPlus, FiShoppingBag, FiTrash2, FiX } from "react-icons/fi";

const CartDrawer = () => {
  const {
    cartDrawerOpen,
    setCartDrawerOpen,
    cartItems,
    productList,
    addToCart,
    removeFromCart,
    getImageUrl,
    cartAmount,
    settings,
  } = useContext(StoreContext);
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.overflow = cartDrawerOpen ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setCartDrawerOpen(false);
    if (cartDrawerOpen) window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [cartDrawerOpen, setCartDrawerOpen]);

  const items = productList.filter(
    (p) => cartItems[p._id] > 0
  );
  const total = cartAmount;
  const FREE_SHIPPING_THRESHOLD = 50;

  const closeAndGo = (path) => {
    setCartDrawerOpen(false);
    navigate(path);
  };

  return (
    <div
      className={`fixed inset-0 z-[90] transition-opacity duration-300 ${
        cartDrawerOpen ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
      aria-hidden={!cartDrawerOpen}
    >
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => setCartDrawerOpen(false)}
      />
      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
          cartDrawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-label="Shopping cart"
      >
        <div className="flex items-center justify-between border-b border-neutral-100 px-6 py-5">
          <h2 className="flex items-center gap-2 text-lg font-bold text-neutral-900">
            <FiShoppingBag className="h-5 w-5" />
            Your Cart
            {items.length > 0 && (
              <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-bold text-brand-600">
                {items.length} {items.length === 1 ? "item" : "items"}
              </span>
            )}
          </h2>
          <button
            onClick={() => setCartDrawerOpen(false)}
            aria-label="Close cart"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 transition hover:bg-neutral-200"
          >
            <FiX className="h-5 w-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
              <FiShoppingBag className="h-7 w-7" />
            </span>
            <p className="text-sm font-medium text-neutral-700">
              Your cart is empty
            </p>
            <p className="text-xs text-neutral-500">
              Discover something you`ll love.
            </p>
            <button
              onClick={() => closeAndGo("/#products")}
              className="mt-2 rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="border-b border-neutral-100 px-6 py-3">
              {total < FREE_SHIPPING_THRESHOLD ? (
                <p className="text-xs text-neutral-500">
                  Add{" "}
                  <span className="font-bold text-brand-600">
                    ${(FREE_SHIPPING_THRESHOLD - total).toFixed(2)}
                  </span>{" "}
                  more for free delivery
                </p>
              ) : (
                <p className="text-xs font-semibold text-emerald-600">
                  You`ve unlocked free delivery
                </p>
              )}
            </div>

            <ul className="flex-1 divide-y divide-neutral-100 overflow-y-auto px-6">
              {items.map((item) => (
                <li key={item._id} className="flex gap-4 py-4">
                  <img
                    src={getImageUrl(item.image)}
                    alt={item.name}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover"
                    loading="lazy"
                  />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-neutral-900">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-xs text-neutral-500">
                          ${item.price}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item._id, true)}
                        aria-label={`Remove ${item.name}`}
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-neutral-400 transition hover:bg-red-50 hover:text-red-500"
                      >
                        <FiTrash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center gap-1 rounded-full bg-neutral-100 px-1 py-1">
                        <button
                          onClick={() => removeFromCart(item._id)}
                          disabled={cartItems[item._id] <= 1}
                          aria-label="Decrease quantity"
                          className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-neutral-700 shadow-sm transition hover:bg-brand-500 hover:text-white disabled:invisible"
                        >
                          <FiMinus className="h-3 w-3" />
                        </button>
                        <span className="min-w-4 text-center text-xs font-bold">
                          {cartItems[item._id]}
                        </span>
                        <button
                          onClick={() => addToCart(item._id)}
                          aria-label="Increase quantity"
                          className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-neutral-700 shadow-sm transition hover:bg-emerald-500 hover:text-white"
                        >
                          <FiPlus className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="text-sm font-bold text-neutral-900">
                        ${(item.price * cartItems[item._id]).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-neutral-100 px-6 py-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-neutral-500">Subtotal</span>
                <span className="text-lg font-bold text-neutral-900">
                  ${total.toFixed(2)}
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => closeAndGo("/placeorder")}
                  className="w-full rounded-full bg-brand-500 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-600"
                >
                  Checkout
                </button>
                <button
                  onClick={() => closeAndGo("/cart")}
                  className="w-full rounded-full border border-neutral-200 py-3.5 text-sm font-semibold text-neutral-700 transition hover:border-neutral-300 hover:bg-neutral-50"
                >
                  View Cart
                </button>
              </div>
              <p className="mt-3 text-center text-[11px] text-neutral-400">
                {settings.footer_slogan?.slice(0, 60)}…
              </p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
};

export default CartDrawer;
