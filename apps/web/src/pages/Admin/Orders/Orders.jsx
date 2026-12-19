import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { assets } from "../../../assets/assets";
import { StoreContext } from "../../../context/StoreContext";

const Orders = () => {
  const { url, token } = useContext(StoreContext);
  const [data, setData] = useState([]);

  const fetchOrders = async () => {
    const response = await axios.get(url + "/api/orders/listorders", {
      headers: { token },
    });

    if (response.data.success) {
      setData(response.data.data);
    } else {
      toast.error("Error Occured");
    }
  };

  const handleStatus = async (event, orderId) => {
    const response = await axios.post(
      url + "/api/orders/status",
      {
        orderId,
        status: event.target.value,
      },
      { headers: { token } }
    );
    if (response.data.success) {
      await fetchOrders();
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="w-full p-4 text-neutral-700 sm:p-8 lg:p-10">
      <h3 className="mb-6 text-xl font-bold text-neutral-900">Order Page</h3>

      <div className="flex flex-col gap-4">
        {data.map((order, index) => (
          <div
            key={index}
            className="grid grid-cols-1 gap-4 rounded-2xl border border-neutral-200 bg-white p-5 text-sm text-neutral-600 shadow-sm sm:grid-cols-[auto_1fr_auto_auto_auto] sm:items-start sm:gap-6"
          >
            <img
              src={assets.parcel_icon}
              alt=""
              className="h-12 w-12 rounded-xl bg-brand-50 object-contain p-2"
            />

            <div className="min-w-0">
              <ul className="flex list-none flex-col gap-1 font-semibold text-neutral-900">
                {order.items.map((item, index) => (
                  <li key={index}>{item.name + " X " + item.quantity}</li>
                ))}
              </ul>
              <p className="mt-4 mb-1 font-semibold text-neutral-900">
                {order.address.firstName + " " + order.address.lastName}
              </p>
              <div className="flex flex-col gap-0.5">
                <p>{order.address.street + ","}</p>
                <p>
                  {order.address.city +
                    ", " +
                    order.address.state +
                    ", " +
                    order.address.country +
                    ", " +
                    order.address.zipcode}
                </p>
                <p className="font-medium text-teal-600">
                  {order.address.phone}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <p className="font-semibold text-neutral-900">
                Items: {order.items.length}
              </p>
              <p className="text-base font-bold text-neutral-900">
                ${order.amount}
              </p>
            </div>

            <select
              onChange={(event) => handleStatus(event, order._id)}
              value={order.status}
              className="w-full cursor-pointer rounded-xl border border-brand-200 bg-brand-50 px-3 py-2.5 text-sm font-medium text-brand-700 outline-none transition focus:ring-2 focus:ring-brand-100 sm:w-44"
            >
              <option value="Food Processing">Food Processing</option>
              <option value="Out For Delivery">Out For Delivery</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
