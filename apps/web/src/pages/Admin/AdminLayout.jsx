import React from "react";
import { Link, Outlet } from "react-router-dom";
import Sidebar from "../../components/Sidebar/Sidebar";

const AdminLayout = () => {
  return (
    <div className="flex min-h-[calc(100vh-72px)] w-full bg-neutral-50">
      <Sidebar />
      <main className="flex-1 overflow-x-hidden">
        <div className="flex items-center justify-between border-b border-neutral-200 bg-white px-4 py-3 sm:px-8">
          <h1 className="text-lg font-bold text-neutral-900">Admin Panel</h1>
          <Link
            to="/"
            className="rounded-full border border-neutral-300 px-4 py-1.5 text-sm font-medium text-neutral-600 transition hover:border-brand-400 hover:text-brand-600"
          >
            Back to Store
          </Link>
        </div>
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
