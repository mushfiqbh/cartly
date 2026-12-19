import React, { useContext, useState } from "react";
import { assets } from "../../assets/assets";
import { Link, useNavigate } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";

const Navbar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState("home");
  const { cartAmount, token, setToken, user } = useContext(StoreContext);

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    navigate("/");
  };

  const linkClass = (key) =>
    `relative pb-1 text-[15px] font-medium transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:rounded-full after:bg-brand-500 after:transition-all after:duration-300 ${
      menu === key
        ? "text-neutral-900 after:w-full"
        : "text-neutral-500 hover:text-neutral-900 after:w-0 hover:after:w-full"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200/70 bg-white/85 backdrop-blur-md">
      <nav className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/">
          <img src={assets.logo} alt="Cartly" className="h-9 w-auto" />
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          <li>
            <Link to="/" onClick={() => setMenu("home")} className={linkClass("home")}>
              Home
            </Link>
          </li>
          <li>
            <a href="#explore-menu" onClick={() => setMenu("menu")} className={linkClass("menu")}>
              Menu
            </a>
          </li>
          <li>
            <a href="#app-download" onClick={() => setMenu("mobile-app")} className={linkClass("mobile-app")}>
              Mobile App
            </a>
          </li>
          <li>
            <a href="#footer" onClick={() => setMenu("contact-us")} className={linkClass("contact-us")}>
              Contact Us
            </a>
          </li>
          {user?.role === "admin" && (
            <li>
              <Link to="/admin" onClick={() => setMenu("admin")} className={linkClass("admin")}>
                Admin Panel
              </Link>
            </li>
          )}
        </ul>

        <div className="flex items-center gap-5">
          <Link to="/search" className="hidden text-neutral-500 transition hover:text-neutral-900 sm:block">
            <img src={assets.search_icon} alt="Search" className="h-5 w-5" />
          </Link>

          <Link to="/cart" className="relative text-neutral-500 transition hover:text-neutral-900">
            <img src={assets.basket_icon} alt="Cart" className="h-6 w-6" />
            {cartAmount > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-500 px-1 text-[10px] font-bold text-white">
                {cartAmount}
              </span>
            )}
          </Link>

          {!token ? (
            <button
              onClick={() => setShowLogin(true)}
              className="rounded-full border border-brand-500 bg-brand-50 px-6 py-2 text-sm font-semibold text-brand-600 transition hover:bg-brand-500 hover:text-white"
            >
              Sign In
            </button>
          ) : (
            <div className="group relative cursor-pointer">
              <img
                src={assets.profile_icon}
                alt="Profile"
                className="h-9 w-9 rounded-full object-cover ring-2 ring-transparent transition group-hover:ring-brand-200"
              />
              <ul className="invisible absolute right-0 top-12 z-20 flex w-44 translate-y-1 flex-col gap-1 rounded-xl border border-neutral-200 bg-white p-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                <li
                  onClick={() => navigate("/profile")}
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-neutral-700 transition hover:bg-brand-50 hover:text-brand-600"
                >
                  <img src={assets.profile_icon} alt="" className="h-4 w-4" />
                  <span>Profile</span>
                </li>
                <li
                  onClick={() => navigate("/myorders")}
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-neutral-700 transition hover:bg-brand-50 hover:text-brand-600"
                >
                  <img src={assets.bag_icon} alt="" className="h-4 w-4" />
                  <span>Orders</span>
                </li>
                {user?.role === "admin" && (
                  <li
                    onClick={() => navigate("/admin")}
                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-purple-600 transition hover:bg-purple-50"
                  >
                    <img src={assets.order_icon} alt="" className="h-4 w-4" />
                    <span>Admin Panel</span>
                  </li>
                )}
                <li className="my-1 border-t border-neutral-100" />
                <li
                  onClick={logout}
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-neutral-700 transition hover:bg-brand-50 hover:text-brand-600"
                >
                  <img src={assets.logout_icon} alt="" className="h-4 w-4" />
                  <span>Logout</span>
                </li>
              </ul>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
