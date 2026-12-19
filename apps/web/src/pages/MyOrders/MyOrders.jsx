import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";

const statusBadge = (status) => {
  const styles = {
    "Food Processing": "bg-amber-50 text-amber-600",
    "Out For Delivery": "bg-blue-50 text-blue-600",
    Delivered: "bg-emerald-50 text-emerald-600",
  };
  return styles[status] || "bg-neutral-100 text-neutral-600";
};

const MyOrders = () => {
  const { url, token } = useContext(StoreContext);
  const [data, setData] = useState([]);

  const fetchOrders = async () => {
    const response = await axios.get(url + "/api/orders/userorders", {
      headers: { token },
    });

    if (response.data.success) {
      setData(response.data.data);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (data.length === 0) {
    return (
      <div className="mx-auto flex min-h-[60vh] w-full max-w-4xl flex-col items-center justify-center gap-4 px-4">
        <h2 className="text-2xl font-bold text-neutral-900">My Orders</h2>
        <p className="text-neutral-500">
          You haven&apos;t placed any orders yet.
        </p>
        <Link
          to="/"
          className="rounded-full bg-brand-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
        >
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6">
      <h2 className="mb-6 text-2xl font-bold text-neutral-900">My Orders</h2>

      <div className="flex flex-col gap-4">
        {data.map((order, index) => (
          <div
            key={order._id || index}
            className="flex flex-col gap-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0">
              <ul className="flex list-none flex-col gap-0.5 text-sm font-medium text-neutral-800">
                {order.items.map((item, i) => (
                  <li key={i}>
                    {item.name} x {item.quantity}
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-sm text-neutral-500">
                {order.address.firstName} {order.address.lastName} -{" "}
                {order.address.phone}
              </p>
            </div>

            <div className="flex items-center justify-between gap-6 sm:flex-col sm:items-end">
              <p className="text-base font-bold text-neutral-900">
                ${order.amount}
              </p>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${statusBadge(order.status)}`}
              >
                {order.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyOrders;
