import React, { useContext, useState } from "react";
import axios from "axios";
import { assets } from "../../../assets/assets";
import { StoreContext } from "../../../context/StoreContext";
import { toast } from "react-toastify";

const inputClass =
  "w-full rounded-lg border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100";

const labelClass = "mb-1.5 block text-sm font-medium text-neutral-600";

const Add = () => {
  const { url, token, categoryList } = useContext(StoreContext);
  const [image, setImage] = useState(false);
  const [data, setData] = useState({
    name: "",
    desc: "",
    price: "",
    category: "",
  });

  const handleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("desc", data.desc);
    formData.append("price", data.price);
    formData.append("category", data.category);
    formData.append("image", image);

    const response = await axios.post(url + "/api/products", formData, {
      headers: { token },
    });
    if (response.data.success) {
      setData({
        name: "",
        desc: "",
        price: "",
        category: "",
      });
      setImage(false);
      toast.success(response.data.message);
    } else {
      toast.error(response.data.message);
    }
  };

  return (
    <div className="w-full p-4 text-neutral-700 sm:p-8 lg:p-10">
      <form
        onSubmit={handleSubmit}
        className="flex max-w-2xl flex-col gap-6"
      >
        <div>
          <label className={labelClass}>Upload Image</label>
          <label
            htmlFor="image"
            className="inline-block cursor-pointer rounded-xl border-2 border-dashed border-neutral-300 p-3 transition hover:border-brand-400"
          >
            <img
              src={image ? URL.createObjectURL(image) : assets.upload_area}
              alt="Upload"
              className="h-32 w-32 rounded-lg object-cover"
            />
          </label>
          <input
            onChange={(e) => setImage(e.target.files[0])}
            type="file"
            id="image"
            hidden
            accept="image/*"
            required
          />
        </div>

        <div>
          <label className={labelClass}>Product Name</label>
          <input
            onChange={handleChange}
            value={data.name}
            type="text"
            name="name"
            placeholder="Type Here"
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Product Description</label>
          <textarea
            onChange={handleChange}
            value={data.desc}
            name="desc"
            rows="6"
            placeholder="Type Content Here"
            className={`${inputClass} resize-y`}
          />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Product Category</label>
            <select
              name="category"
              onChange={handleChange}
              value={data.category}
              className={inputClass}
              required
            >
              <option value="" disabled>
                Select Category
              </option>
              {categoryList.map((cat) => (
                <option key={cat._id} value={cat.label}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>Product Price</label>
            <input
              onChange={handleChange}
              value={data.price}
              type="number"
              name="price"
              placeholder="$20"
              className={inputClass}
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-40 rounded-xl bg-neutral-900 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800 active:scale-[0.98]"
        >
          ADD
        </button>
      </form>
    </div>
  );
};

export default Add;
