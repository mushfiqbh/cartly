import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";

const gridCols =
  "grid grid-cols-[auto_1fr_auto_auto_auto_auto] items-center gap-x-4 gap-y-3 sm:gap-x-6";

const Cart = () => {
  const { productList, cartItems, addToCart, removeFromCart, getImageUrl, cartAmount } =
    useContext(StoreContext);
  const navigate = useNavigate();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-neutral-900">
        Your Cart
      </h1>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[2fr_1fr]">
        {/* Items */}
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-100 sm:p-8">
          <div
            className={`${gridCols} border-b border-neutral-200 pb-4 text-xs font-semibold uppercase tracking-wider text-neutral-400`}
          >
            <span />
            <span>Item</span>
            <span>Price</span>
            <span>Quantity</span>
            <span>Total</span>
            <span />
          </div>

          {productList?.map((item) => {
            if (!cartItems[item._id]) return null;
            return (
              <div key={item._id} className={`${gridCols} border-b border-neutral-100 py-4 last:border-0`}>
                <img
                  src={getImageUrl(item.image)}
                  alt={item.name}
                  className="h-14 w-14 rounded-xl object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate font-semibold text-neutral-900">
                    {item.name}
                  </p>
                  <p className="mt-0.5 line-clamp-1 text-xs text-neutral-400">
                    {item.desc}
                  </p>
                </div>
                <p className="text-sm text-neutral-600">${item.price}</p>
                <div className="flex items-center gap-2 rounded-full bg-neutral-100 px-1.5 py-1">
                  <button
                    disabled={cartItems[item._id] === 1}
                    onClick={() => removeFromCart(item._id)}
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-sm font-bold text-neutral-700 shadow-sm transition hover:bg-brand-500 hover:text-white disabled:invisible"
                  >
                    −
                  </button>
                  <span className="min-w-4 text-center text-sm font-semibold">
                    {cartItems[item._id]}
                  </span>
                  <button
                    onClick={() => addToCart(item._id)}
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-sm font-bold text-neutral-700 shadow-sm transition hover:bg-emerald-500 hover:text-white"
                  >
                    +
                  </button>
                </div>
                <p className="font-semibold text-neutral-900">
                  ${item?.price * cartItems[item._id]}
                </p>
                <button
                  onClick={() => {
                    confirm("Are You Sure to REMOVE this Item")
                      ? removeFromCart(item._id, true)
                      : null;
                  }}
                  className="text-xs font-semibold text-red-500 transition hover:text-red-600"
                >
                  Remove
                </button>
              </div>
            );
          })}

          {cartAmount === 0 && (
            <p className="py-10 text-center text-sm text-neutral-400">
              Your cart is empty.
            </p>
          )}
        </div>

        {/* Summary */}
        <div className="flex flex-col gap-6">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-100">
            <h2 className="mb-5 text-lg font-bold text-neutral-900">
              Order Summary
            </h2>
            <div className="flex flex-col gap-3 text-sm">
              <div className="flex justify-between text-neutral-500">
                <p>Subtotal</p>
                <p className="font-medium text-neutral-900">${cartAmount}</p>
              </div>
              <div className="flex justify-between text-neutral-500">
                <p>Delivery Fee</p>
                <p className="font-medium text-neutral-900">
                  ${cartAmount ? 2 : 0}
                </p>
              </div>
              <hr className="border-neutral-100" />
              <div className="flex justify-between">
                <p className="font-semibold text-neutral-900">Total</p>
                <p className="text-lg font-bold text-brand-500">
                  ${cartAmount ? cartAmount + 2 : 0}
                </p>
              </div>
            </div>
            <button
              onClick={() => navigate("/placeorder")}
              className="mt-6 w-full rounded-xl bg-brand-500 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-600 active:scale-[0.98]"
            >
              PROCEED TO CHECKOUT
            </button>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-100">
            <p className="text-sm font-semibold text-neutral-900">
              Have a promo code?
            </p>
            <div className="mt-3 flex overflow-hidden rounded-xl bg-neutral-100">
              <input
                type="text"
                placeholder="Enter code"
                className="w-full bg-transparent px-4 py-3 text-sm outline-none placeholder:text-neutral-400"
              />
              <button className="bg-ink px-5 text-sm font-semibold text-white transition hover:bg-neutral-800">
                Apply
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
