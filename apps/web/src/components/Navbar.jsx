import { useContext, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { StoreContext } from "../context/StoreContext";
import {
  FiMenu,
  FiPackage,
  FiSearch,
  FiShoppingBag,
  FiUser,
  FiX,
} from "react-icons/fi";

const navLinks = [
  { label: "Home", to: "/", end: true },
  { label: "Shop", to: "/#products" },
  { label: "Categories", to: "/#categories" },
  { label: "New Arrivals", to: "/?tab=new#products" },
  { label: "Best Sellers", to: "/?tab=best#products" },
  { label: "Offers", to: "/#offers" },
];

const iconBtn =
  "relative flex h-10 w-10 items-center justify-center rounded-full text-neutral-600 transition hover:bg-neutral-100 hover:text-neutral-900";

const badgeClass =
  "absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-brand-500 px-1 text-[10px] font-bold text-white ring-2 ring-[#faf8f5]";

const Navbar = ({ setShowLogin, mobileOpen, setMobileOpen }) => {
  const {
    token,
    setToken,
    user,
    cartAmount,
    setCartDrawerOpen,
    setSearchOpen,
  } = useContext(StoreContext);
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setMobileOpen(false);
    navigate("/");
  };

  const linkClass = ({ isActive }) =>
    `relative px-1 py-1.5 text-[15px] font-medium transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:rounded-full after:bg-brand-500 after:transition-all after:duration-300 ${
      isActive
        ? "text-neutral-900 after:w-full"
        : "text-neutral-500 hover:text-neutral-900 after:w-0 hover:after:w-full"
    }`;

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-neutral-200/70 bg-[#faf8f5]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Left: mobile menu + logo */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className={`${iconBtn} md:hidden`}
            >
              <FiMenu className="h-5 w-5" />
            </button>
            <Link to="/" aria-label="CartlyPlus home" className="flex items-center gap-2">
              <img src="/logo.png" alt="CartlyPlus" className="h-9 w-auto" />
              <span className="hidden text-lg font-extrabold tracking-tight text-neutral-900 sm:block">
                Cartly<span className="text-brand-500">Plus</span>
              </span>
            </Link>
          </div>

          {/* Center: nav */}
          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) =>
              link.to === "/" ? (
                <NavLink key={link.label} to="/" end className={linkClass}>
                  {link.label}
                </NavLink>
              ) : (
                <Link key={link.label} to={link.to} className={linkClass({ isActive: false })}>
                  {link.label}
                </Link>
              )
            )}
            {user?.role === "admin" && (
              <Link to="/admin" className="text-sm font-semibold text-purple-600 transition hover:text-purple-700">
                Admin
              </Link>
            )}
          </nav>

          {/* Right: actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className={iconBtn}
            >
              <FiSearch className="h-5 w-5" />
            </button>

            {token ? (
              <Link to="/profile" aria-label="Account" className={`${iconBtn} hidden sm:flex`}>
                <FiUser className="h-5 w-5" />
              </Link>
            ) : (
              <button
                onClick={() => setShowLogin(true)}
                aria-label="Sign in"
                className={`${iconBtn} hidden sm:flex`}
              >
                <FiUser className="h-5 w-5" />
              </button>
            )}

            <button
              onClick={() => setCartDrawerOpen(true)}
              aria-label="Open cart"
              className={iconBtn}
            >
              <FiShoppingBag className="h-5 w-5" />
              {cartAmount > 0 && (
                <span className={badgeClass}>{cartAmount}</span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu drawer */}
      <div
        className={`fixed inset-0 z-[90] transition-opacity duration-300 md:hidden ${
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!mobileOpen}
      >
        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <aside
          className={`absolute left-0 top-0 flex h-full w-[85%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          role="dialog"
          aria-label="Menu"
        >
          <div className="flex items-center justify-between border-b border-neutral-100 px-5 py-4">
            <Link to="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-2">
              <img src="/logo.png" alt="CartlyPlus" className="h-8 w-auto" />
              <span className="text-lg font-extrabold text-neutral-900">
                Cartly<span className="text-brand-500">Plus</span>
              </span>
            </Link>
            <button
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 transition hover:bg-neutral-200"
            >
              <FiX className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-1 overflow-y-auto px-4 py-4" aria-label="Mobile">
            {navLinks.map((link) =>
              link.to === "/" ? (
                <NavLink
                  key={link.label}
                  to="/"
                  end
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-[15px] font-medium transition ${
                      isActive ? "bg-brand-50 text-brand-700" : "text-neutral-700 hover:bg-neutral-50"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ) : (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-[15px] font-medium text-neutral-700 transition hover:bg-neutral-50"
                >
                  {link.label}
                </Link>
              )
            )}

            <div className="my-3 border-t border-neutral-100" />

            {token ? (
              <>
                <Link
                  to="/profile"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] font-medium text-neutral-700 transition hover:bg-neutral-50"
                >
                  <FiUser className="h-4 w-4" /> Profile
                </Link>
                <Link
                  to="/myorders"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] font-medium text-neutral-700 transition hover:bg-neutral-50"
                >
                  <FiPackage className="h-4 w-4" /> My Orders
                </Link>
                {user?.role === "admin" && (
                  <Link
                    to="/admin"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] font-medium text-purple-600 transition hover:bg-purple-50"
                  >
                    <FiPackage className="h-4 w-4" /> Admin Panel
                  </Link>
                )}
                <button
                  onClick={logout}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-left text-[15px] font-medium text-red-600 transition hover:bg-red-50"
                >
                  <FiX className="h-4 w-4" /> Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  setMobileOpen(false);
                  setShowLogin(true);
                }}
                className="mt-1 rounded-xl bg-brand-500 px-4 py-3 text-[15px] font-semibold text-white transition hover:bg-brand-600"
              >
                Sign In / Create Account
              </button>
            )}
          </nav>
        </aside>
      </div>
    </>
  );
};

export default Navbar;
