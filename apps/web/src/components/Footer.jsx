import { useContext } from "react";
import { Link } from "react-router-dom";
import { StoreContext } from "../context/StoreContext";
import {
  FiFacebook,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
  FiTwitter,
} from "react-icons/fi";

const Footer = () => {
  const { settings } = useContext(StoreContext);
  const year = new Date().getFullYear();

  const columns = [
    {
      title: "Shop",
      links: [
        { label: "All Products", to: "/#products" },
        { label: "Categories", to: "/#categories" },
        { label: "New Arrivals", to: "/?tab=new#products" },
        { label: "Best Sellers", to: "/?tab=best#products" },
        { label: "Offers", to: "/#offers" },
      ],
    },
    {
      title: "Customer Support",
      links: [
        { label: "Contact Us", to: `/info/faq` },
        { label: "FAQs", to: "/info/faq" },
        { label: "Shipping Information", to: "/info/shipping" },
        { label: "Return Policy", to: "/info/returns" },
        { label: "Privacy Policy", to: "/info/privacy" },
      ],
    },
    {
      title: "Account",
      links: [
        { label: "My Account", to: "/profile" },
        { label: "My Orders", to: "/myorders" },
        { label: "Shopping Cart", to: "/cart" },
      ],
    },
  ];

  const socials = [
    { key: "social_facebook", icon: FiFacebook, label: "Facebook" },
    { key: "social_twitter", icon: FiTwitter, label: "Twitter" },
    { key: "social_linkedin", icon: FiLinkedin, label: "LinkedIn" },
  ];

  return (
    <footer id="footer" className="mt-10 scroll-mt-24 border-t border-neutral-200 bg-white">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-12">
          {/* Brand */}
          <div className="flex flex-col items-start gap-4">
            <Link to="/" className="flex items-center gap-2">
              <img src="/logo.png" alt="CartlyPlus" className="h-9 w-auto" />
              <span className="text-lg font-extrabold tracking-tight text-neutral-900">
                Cartly<span className="text-brand-500">Plus</span>
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-neutral-500">
              {settings.footer_slogan}
            </p>
            <div className="flex items-center gap-2.5">
              {socials.map(({ key, icon: Icon, label }) => (
                <a
                  key={key}
                  href={settings[key] || "#"}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 text-neutral-500 transition hover:bg-neutral-900 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <div className="mt-2 flex flex-col gap-1.5 text-sm text-neutral-500">
              <span className="inline-flex items-center gap-2">
                <FiMail className="h-4 w-4 text-brand-500" />
                {settings.footer_email}
              </span>
              <span className="inline-flex items-center gap-2">
                <FiPhone className="h-4 w-4 text-brand-500" />
                {settings.footer_phone}
              </span>
              <span className="inline-flex items-center gap-2">
                <FiMapPin className="h-4 w-4 text-brand-500" />
                {settings.footer_address}
              </span>
            </div>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="flex flex-col gap-3">
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-neutral-900">
                {col.title}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-neutral-500 transition hover:text-brand-600"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-neutral-100 pt-8 sm:flex-row">
          <p className="text-xs text-neutral-400">
            © {year} CartlyPlus. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-neutral-400">
            <Link to="/info/terms" className="transition hover:text-neutral-700">
              Terms &amp; Conditions
            </Link>
            <Link to="/info/privacy" className="transition hover:text-neutral-700">
              Privacy Policy
            </Link>
          </div>
          <p className="text-[11px] uppercase tracking-wider text-neutral-300">
            Visa · Mastercard · Amex · PayPal
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
