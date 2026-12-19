
import React, { useContext, useState } from "react";
import { StoreContext } from "../../context/StoreContext";
import FoodItem from "../FoodItem/FoodItem";

const FoodDisplay = ({ category }) => {
  const { productList } = useContext(StoreContext);

  const [query, setQuery] = useState("");
  const [searchMessage, setSearchMessage] = useState("Top dishes near you");
  const [filtered, setFiltered] = useState([]);

  const handleSearch = (event) => {
    const value = event.target.value;
    setQuery(value);

    if (!value.trim()) {
      setSearchMessage("Top dishes near you");
      setFiltered([]);
    } else {
      const results = productList.filter((item) =>
        item.name.toLowerCase().includes(value.toLowerCase())
      );

      if (results.length === 0) {
        setSearchMessage("No Match Found");
        setFiltered([]);
      } else {
        setSearchMessage(`${results.length} Search Results Found`);
        setFiltered(results);
      }
    }
  };

  const displayedFoods = query.trim()
    ? filtered
    : productList.filter(
        (item) => category === "All" || category === item.category
      );

  return (
    <section
      id="food-display"
      className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
    >
      {/* Top Bar */}
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2
            className={`text-2xl font-bold tracking-tight sm:text-3xl ${
              searchMessage === "Top dishes near you"
                ? "text-gray-900"
                : "text-brand-600"
            }`}
          >
            {searchMessage}
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Discover delicious food and your favorite dishes.
          </p>
        </div>

        {/* Search Bar */}
        <form
          id="search-form"
          onSubmit={(event) => event.preventDefault()}
          className="w-full sm:max-w-sm"
        >
          <div className="relative">
            <svg
              className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <circle cx="11" cy="11" r="7" />
              <path
                strokeLinecap="round"
                d="m20 20-4-4"
              />
            </svg>

            <input
              type="search"
              name="query"
              value={query}
              onChange={handleSearch}
              placeholder="Search foods here..."
              className="w-full rounded-full border border-gray-200 bg-white py-3 pl-12 pr-4 text-sm text-gray-800 shadow-sm outline-none transition placeholder:text-gray-400 hover:border-gray-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </div>
        </form>
      </div>

      {/* Food List */}
      {displayedFoods.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {displayedFoods.map((item) => (
            <FoodItem
              key={item._id}
              id={item._id}
              name={item.name}
              price={item.price}
              desc={item.desc}
              image={item.image}
              rating={item.rating}
            />
          ))}
        </div>
      ) : (
        <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50 px-4 text-center">
          <svg
            className="mb-4 h-12 w-12 text-gray-300"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <circle cx="11" cy="11" r="7" />
            <path
              strokeLinecap="round"
              d="m20 20-4-4"
            />
          </svg>

          <h3 className="text-lg font-semibold text-gray-800">
            No food found
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Try searching for something else.
          </p>
        </div>
      )}
    </section>
  );
};

export default FoodDisplay;
