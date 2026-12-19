import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { StoreContext } from "../context/StoreContext";
import { FiX } from "react-icons/fi";

const AnnouncementBar = () => {
  const { settings } = useContext(StoreContext);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed || !settings.announcement_text) return null;

  return (
    <div className="relative flex items-center justify-center gap-2 bg-ink px-10 py-2 text-center text-[13px] text-white/90">
      <span className="truncate">
        {settings.announcement_text}
        {settings.announcement_link && (
          <>
            {" "}
            <Link
              to="/#products"
              className="font-semibold text-amber-300 underline decoration-amber-300/50 underline-offset-2 transition hover:text-amber-200"
            >
              {settings.announcement_link}
            </Link>
          </>
        )}
      </span>
      <button
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-white/60 transition hover:bg-white/10 hover:text-white"
      >
        <FiX className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};

export default AnnouncementBar;
