import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { StoreContext } from "../../../context/StoreContext";
import { assets } from "../../../assets/assets";

const inputClass =
  "w-full rounded-lg border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100";

const labelClass = "mb-1.5 block text-sm font-medium text-neutral-600";

const Categories = () => {
  const { url, token, categoryList, fetchCategoryList, getImageUrl } =
    useContext(StoreContext);
  const [image, setImage] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [label, setLabel] = useState("");

  const resetForm = () => {
    setLabel("");
    setImage(false);
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append("label", label);
    if (image) formData.append("image", image);

    const endpoint = editingId
      ? `${url}/api/categories/${editingId}`
      : `${url}/api/categories`;

    try {
      const response = await axios({
        method: editingId ? "put" : "post",
        url: endpoint,
        data: formData,
        headers: { token },
      });
      if (response.data.success) {
        toast.success(response.data.message);
        resetForm();
        fetchCategoryList();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error("Error Occured");
    }
  };

  const startEdit = (category) => {
    setEditingId(category._id);
    setLabel(category.label);
    setImage(false);
  };

  const removeCategory = async (categoryId) => {
    const response = await axios.delete(
      url + "/api/categories/" + categoryId,
      { headers: { token } }
    );
    if (response.data.success) {
      toast.success(response.data.message);
      fetchCategoryList();
    } else {
      toast.error(response.data.message);
    }
  };

  return (
    <div className="w-full p-4 text-neutral-700 sm:p-8 lg:p-10">
      <h2 className="mb-6 text-xl font-bold text-neutral-900">
        Manage Categories
      </h2>

      <form
        onSubmit={handleSubmit}
        className="mb-10 flex max-w-2xl flex-col gap-6 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-100 sm:p-8"
      >
        <div>
          <label className={labelClass}>Category Image</label>
          <label
            htmlFor="category-image"
            className="inline-block cursor-pointer rounded-xl border-2 border-dashed border-neutral-300 p-3 transition hover:border-brand-400"
          >
            <img
              src={
                image
                  ? URL.createObjectURL(image)
                  : editingId
                  ? categoryList.find((c) => c._id === editingId)?.image
                    ? getImageUrl(
                        categoryList.find((c) => c._id === editingId).image
                      )
                    : assets.upload_area
                  : assets.upload_area
              }
              alt="Category"
              className="h-24 w-24 rounded-lg object-cover"
            />
          </label>
          <input
            onChange={(e) => setImage(e.target.files[0])}
            type="file"
            id="category-image"
            hidden
            accept="image/*"
          />
          {editingId && !image && (
            <p className="mt-2 text-xs text-neutral-400">
              Leave empty to keep the current image
            </p>
          )}
        </div>

        <div>
          <label className={labelClass}>Category Label</label>
          <input
            onChange={(e) => setLabel(e.target.value)}
            value={label}
            type="text"
            placeholder="Type Here"
            className={inputClass}
            required
          />
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            className="rounded-xl bg-neutral-900 px-8 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800 active:scale-[0.98]"
          >
            {editingId ? "UPDATE" : "ADD"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-xl border border-neutral-300 px-8 py-3 text-sm font-semibold text-neutral-600 transition hover:border-neutral-400"
            >
              CANCEL
            </button>
          )}
        </div>
      </form>

      <div className="flex flex-col gap-3">
        {categoryList.map((item) => (
          <div
            key={item._id}
            className="grid grid-cols-[auto_1fr_auto_auto] items-center gap-x-4 gap-y-2 rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm sm:gap-x-6 sm:px-5"
          >
            {item.image ? (
              <img
                src={getImageUrl(item.image)}
                alt={item.label}
                className="h-12 w-12 rounded-full object-cover"
              />
            ) : (
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-lg font-bold text-brand-500">
                {item.label.charAt(0).toUpperCase()}
              </span>
            )}
            <p className="min-w-0 truncate font-medium text-neutral-900">
              {item.label}
            </p>
            <button
              onClick={() => startEdit(item)}
              className="cursor-pointer text-sm font-semibold text-brand-500 transition hover:text-brand-600"
            >
              Edit
            </button>
            <button
              onClick={() => removeCategory(item._id)}
              className="cursor-pointer text-sm font-semibold text-red-500 transition hover:text-red-600"
            >
              Remove
            </button>
          </div>
        ))}

        {categoryList.length === 0 && (
          <p className="py-10 text-center text-sm text-neutral-400">
            No categories yet. Add one above.
          </p>
        )}
      </div>
    </div>
  );
};

export default Categories;
