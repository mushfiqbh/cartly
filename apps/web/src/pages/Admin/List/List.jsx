import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { StoreContext } from "../../../context/StoreContext";

const rowClass =
  "grid grid-cols-[auto_1fr_auto_auto_auto] items-center gap-x-4 gap-y-2 rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm sm:gap-x-6 sm:px-5";

const List = () => {
  const { url, token, getImageUrl } = useContext(StoreContext);
  const [list, setList] = useState([]);

  const fetchList = async () => {
    const response = await axios.get(url + "/api/products");

    if (response.data.success) {
      setList(response.data.data);
    } else {
      toast.error("Error Occured");
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  const removeFood = async (foodID) => {
    const response = await axios.delete(url + "/api/products/" + foodID, {
      headers: { token },
    });
    await fetchList();
    if (response.data.success) {
      toast.success(response.data.message);
    } else {
      toast.error("Error Occured");
    }
  };

  return (
    <div className="w-full p-4 text-neutral-700 sm:p-8 lg:p-10">
      <h2 className="mb-6 text-xl font-bold text-neutral-900">
        All Products List
      </h2>

      <div className="flex flex-col gap-3">
        <div
          className={`${rowClass} bg-neutral-50 text-xs font-semibold uppercase tracking-wider text-neutral-400 max-sm:hidden`}
        >
          <span className="w-16" />
          <span>Name</span>
          <span className="hidden sm:block">Category</span>
          <span>Price</span>
          <span>Action</span>
        </div>

        {list.map((item, index) => (
          <div key={index} className={rowClass}>
            <img
              src={getImageUrl(item.image)}
              alt={item.name}
              className="h-12 w-12 rounded-lg object-cover"
            />
            <p className="min-w-0 truncate font-medium text-neutral-900">
              {item.name}
            </p>
            <p className="hidden text-neutral-500 sm:block">{item.category}</p>
            <p className="font-semibold text-neutral-900">${item.price}</p>
            <button
              onClick={() => removeFood(item._id)}
              className="cursor-pointer text-sm font-semibold text-red-500 transition hover:text-red-600"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default List;
