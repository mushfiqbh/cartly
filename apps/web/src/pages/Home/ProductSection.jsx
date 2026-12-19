import { useContext, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";
import ProductCard from "../../components/ProductCard";
import { FiSearch, FiX } from "react-icons/fi";

const TABS = [
  { key: "all", label: "All Products" },
  { key: "new", label: "New Arrivals" },
  { key: "best", label: "Best Sellers" },
  { key: "trending", label: "Trending" },
];

const ProductSection = ({ category, setCategory }) => {
  const { productList, searchQuery, setSearchQuery, setSearchOpen } =
    useContext(StoreContext);
  const [searchParams, setSearchParams] = useSearchParams();

  const tab = TABS.some((t) => t.key === searchParams.get("tab"))
    ? searchParams.get("tab")
    : "all";

  const setTab = (key) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (key === "all") next.delete("tab");
      else next.set("tab", key);
      return next;
    });
  };

  const { newIds, bestIds } = useMemo(() => {
    const objectIdTime = (id) => parseInt(String(id).slice(0, 8), 16) * 1000;
    const sorted = [...productList].sort(
      (a, b) => objectIdTime(b._id) - objectIdTime(a._id)
    );
    const newIds = new Set(sorted.slice(0, 8).map((p) => p._id));
    const byRating = [...productList]
      .sort((a, b) => (b.rating || 0) - (a.rating || 0))
      .slice(0, Math.max(1, Math.ceil(productList.length * 0.25)));
    const bestIds = new Set(byRating.map((p) => p._id));
    return { newIds, bestIds };
  }, [productList]);

  const query = searchQuery.trim().toLowerCase();

  const displayed = useMemo(() => {
    let items = productList;

    if (query) {
      items = items.filter((p) => p.name.toLowerCase().includes(query));
    } else {
      if (category !== "All") {
        items = items.filter((p) => p.category === category);
      }
      if (tab === "new") items = items.filter((p) => newIds.has(p._id));
      if (tab === "best")
        items = [...items].sort((a, b) => (b.rating || 0) - (a.rating || 0));
      if (tab === "trending") items = items.filter((p) => (p.rating || 0) >= 4.5);
    }
    return items;
  }, [productList, query, category, tab, newIds]);

  const badgeFor = (item) => {
    if (newIds.has(item._id) && (tab === "new" || tab === "all")) return "NEW";
    if (bestIds.has(item._id)) return "BESTSELLER";
    return null;
  };

  return (
    <section
      id="products"
      className="mx-auto w-full max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6 lg:px-8"
    >
      <div
        role="tablist"
        aria-label="Product filters"
        className="no-scrollbar flex gap-1 overflow-x-auto rounded-full bg-neutral-200/60 p-1"
      >
        {TABS.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={tab === t.key && !query}
            onClick={() => {
              setTab(t.key);
              if (query) setSearchOpen(false);
            }}
            className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold transition-all duration-200 sm:px-5 ${
              tab === t.key && !query
                ? "bg-white text-neutral-900 shadow-sm"
                : "text-neutral-500 hover:text-neutral-800"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <button
        onClick={() => setSearchOpen(true)}
        className="flex shrink-0 items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2.5 text-sm text-neutral-500 transition hover:border-brand-300 hover:text-neutral-800"
      >
        <FiSearch className="h-4 w-4" />
        Search products
      </button>

      {/* Active filters */}
      {query && (
        <div className="mb-6 flex items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-4 py-1.5 text-sm font-semibold text-white">
            “{searchQuery.trim()}”
            <button
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="flex h-4 w-4 items-center justify-center rounded-full transition hover:bg-white/20"
            >
              <FiX className="h-3 w-3" />
            </button>
          </span>
        </div>
      )}
      {!query && category !== "All" && (
        <div className="mb-6 flex items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-1.5 text-sm font-semibold text-brand-700">
            {category}
            <button
              onClick={() => setCategory("All")}
              aria-label="Clear category filter"
              className="flex h-4 w-4 items-center justify-center rounded-full transition hover:bg-brand-200"
            >
              <FiX className="h-3 w-3" />
            </button>
          </span>
        </div>
      )}

      {/* Grid */}
      {displayed.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
          {displayed.map((item) => (
            <ProductCard
              id={item._id}
              key={item._id} 
              name={item.name}
              price={item.price}
              desc={item.desc}
              image={item.image}
              rating={item.rating}
              category={item.category}
              badge={badgeFor(item)}
            />
          ))}
        </div>
      ) : (
        <div className="flex min-h-64 flex-col items-center justify-center rounded-3xl border border-dashed border-neutral-300 bg-white/60 px-4 text-center">
          <FiSearch className="mb-4 h-12 w-12 text-neutral-300" />
          <h3 className="text-lg font-semibold text-neutral-800">
            {query ? "No products found" : "Nothing here yet"}
          </h3>
          <p className="mt-1 text-sm text-neutral-500">
            {query
              ? `Try a different search for “${searchQuery.trim()}”.`
              : "Check back soon — new products are on the way."}
          </p>
          {query && (
            <button
              onClick={() => setSearchOpen(true)}
              className="mt-4 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
            >
              Search again
            </button>
          )}
        </div>
      )}
    </section>
  );
};

export default ProductSection;
