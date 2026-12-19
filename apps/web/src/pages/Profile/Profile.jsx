import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";

const Profile = () => {
  const { user, setToken } = useContext(StoreContext);
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    navigate("/");
  };

  if (!user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-neutral-200 border-t-brand-500" />
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-md px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
        <h2 className="mb-6 text-2xl font-bold text-neutral-900">Profile</h2>

        <dl className="flex flex-col gap-4 text-sm">
          <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
            <dt className="text-neutral-500">Name</dt>
            <dd className="font-medium text-neutral-900">{user.name}</dd>
          </div>
          <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
            <dt className="text-neutral-500">Email</dt>
            <dd className="font-medium text-neutral-900">{user.email}</dd>
          </div>
          <div className="flex items-center justify-between pb-1">
            <dt className="text-neutral-500">Role</dt>
            <dd>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                  user.role === "admin"
                    ? "bg-purple-50 text-purple-600"
                    : "bg-brand-50 text-brand-600"
                }`}
              >
                {user.role}
              </span>
            </dd>
          </div>
        </dl>

        <button
          onClick={logout}
          className="mt-8 w-full rounded-xl border border-red-200 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-50"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;
