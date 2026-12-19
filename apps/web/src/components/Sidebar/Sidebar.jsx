import React from "react";
import { NavLink } from "react-router-dom";
import { assets } from "../../assets/assets";

const Sidebar = () => {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition ${
      isActive
        ? "border-brand-200 bg-brand-50 text-brand-600"
        : "border-transparent text-neutral-600 hover:border-neutral-200 hover:bg-neutral-50"
    }`;

  return (
    <aside className="flex min-h-screen w-full flex-col gap-2 border-r border-neutral-200 bg-white p-4 md:w-60 md:p-6">
      <p className="px-3 pb-2 text-xs font-bold uppercase tracking-widest text-neutral-400">
        Admin Panel
      </p>
      <nav className="flex flex-col gap-1">
        <NavLink to="/admin/add" className={linkClass}>
          <img src={assets.add_icon} alt="" className="h-5 w-5" />
          <span className="hidden md:inline">Add Items</span>
        </NavLink>
        <NavLink to="/admin/list" className={linkClass}>
          <img src={assets.order_icon} alt="" className="h-5 w-5" />
          <span className="hidden md:inline">List Items</span>
        </NavLink>
        <NavLink to="/admin/categories" className={linkClass}>
          <img src={assets.order_icon} alt="" className="h-5 w-5" />
          <span className="hidden md:inline">Categories</span>
        </NavLink>
        <NavLink to="/admin/settings" className={linkClass}>
          <img src={assets.profile_icon} alt="" className="h-5 w-5" />
          <span className="hidden md:inline">Settings</span>
        </NavLink>
        <NavLink to="/admin/orders" className={linkClass}>
          <img src={assets.order_icon} alt="" className="h-5 w-5" />
          <span className="hidden md:inline">Orders</span>
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
