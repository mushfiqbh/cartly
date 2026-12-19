import React, { useContext, useState } from "react";
import { StoreContext } from "../../context/StoreContext";
import axios from "axios";

const PlaceOrder = () => {
  const { productList, cartItems, cartAmount, token, url } =
    useContext(StoreContext);

  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const orderItems = [];

    productList.forEach((item) => {
      if (cartItems[item._id] > 0) {
        orderItems.push({
          ...item,
          quantity: cartItems[item._id],
        });
      }
    });

    const orderData = {
      address: data,
      items: orderItems,
      amount: cartAmount + 2,
    };

    try {
      const response = await axios.post(
        url + "/api/orders/place",
        orderData,
        {
          headers: { token },
        }
      );

      if (response.data.success) {
        const { session_url } = response.data;
        window.location.replace(session_url);
      } else {
        alert("Error Occurred");
      }
    } catch (error) {
      console.error("Order submission failed:", error);
      alert("Failed to place order. Please try again.");
    }
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100";

  const fields = [
    { name: "email", placeholder: "Email Address", type: "email" },
    { name: "street", placeholder: "Street", type: "text" },
    { name: "city", placeholder: "City", type: "text" },
    { name: "state", placeholder: "State", type: "text" },
    { name: "zipcode", placeholder: "Zip Code", type: "text" },
    { name: "country", placeholder: "Country", type: "text" },
    { name: "phone", placeholder: "Phone", type: "tel" },
  ];

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:gap-16"
    >
      {/* Delivery Information */}
      <div className="flex flex-col gap-5">
        <div className="mb-2">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Delivery Information
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Enter your details to complete your order.
          </p>
        </div>

        {/* First and Last Name */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            className={inputClass}
            onChange={handleChange}
            type="text"
            placeholder="First Name"
            name="firstName"
            value={data.firstName}
            required
          />

          <input
            className={inputClass}
            onChange={handleChange}
            type="text"
            placeholder="Last Name"
            name="lastName"
            value={data.lastName}
            required
          />
        </div>

        {/* Other Fields */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {fields.map((field) => (
            <input
              key={field.name}
              className={`${inputClass} ${
                ["email", "street", "phone"].includes(field.name)
                  ? "sm:col-span-2"
                  : ""
              }`}
              onChange={handleChange}
              type={field.type}
              placeholder={field.placeholder}
              name={field.name}
              value={data[field.name]}
              required
            />
          ))}
        </div>
      </div>

      {/* Order Summary */}
      <div className="h-fit rounded-xl border border-gray-200 bg-white p-6 shadow-sm lg:sticky lg:top-8">
        <h2 className="mb-6 text-xl font-bold text-gray-900">
          Cart Total
        </h2>

        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <p>Subtotal</p>
            <p className="font-medium text-gray-900">
              ${cartAmount}
            </p>
          </div>

          <div className="flex items-center justify-between text-sm text-gray-600">
            <p>Delivery Fee</p>
            <p className="font-medium text-gray-900">
              ${cartAmount ? 2 : 0}
            </p>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-gray-900">Total</p>
              <p className="text-xl font-bold text-brand-600">
                ${cartAmount ? cartAmount + 2 : 0}
              </p>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="mt-7 w-full rounded-lg bg-brand-500 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 active:scale-[0.98]"
        >
          PROCEED TO PAYMENT
        </button>

        <p className="mt-4 text-center text-xs text-gray-400">
          Your order will be processed securely.
        </p>
      </div>
    </form>
  );
};

export default PlaceOrder;
