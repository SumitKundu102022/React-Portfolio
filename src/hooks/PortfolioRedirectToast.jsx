import { useEffect, useState } from "react";
import { MdOutlineFiberNew } from "react-icons/md";

const NEW_PORTFOLIO_URL = "https://sumit-3d-rebuild.preview.emergentagent.com/";

export default function PortfolioRedirectToast() {
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const alreadyShown = localStorage.getItem("portfolioRedirectToast");

    if (!alreadyShown) {
      const timer = setTimeout(() => {
        setShowToast(true);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleVisit = () => {
    localStorage.setItem("portfolioRedirectToast", "true");
    window.location.href = NEW_PORTFOLIO_URL;
  };

  const handleCancel = () => {
    localStorage.setItem("portfolioRedirectToast", "true");
    setShowToast(false);
  };

  if (!showToast) return null;

  return (
    <div
      className="
        fixed bottom-6 left-1/2 z-[9999]
        w-[calc(100%-30px)] max-w-md
        -translate-x-1/2
        rounded-2xl
        border border-white/15
        bg-black/80
        p-4
        text-white
        shadow-2xl
        backdrop-blur-xl
        animate-[toastIn_0.5s_ease-out]
      "
    >
      {/* Message */}
      <div className="flex items-center gap-3">
        {/* Icon */}
        <MdOutlineFiberNew
          className="
            flex h-11 w-11 shrink-0 items-center justify-center
            rounded-xl
             text-[#07effe]
             bg-white/10
            text-xl"
        />

        {/* Text */}
        <div>
          <h3 className="text-sm font-semibold">
            Explore the beta version of our new website
          </h3>

          <p className="mt-1 text-xs leading-relaxed text-white/70">
            Would you like to visit my new portfolio website?
          </p>
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-4 flex gap-2">
        <button
          onClick={handleVisit}
          className="
            flex-1 rounded-xl
            bg-white px-4 py-2.5
            text-sm font-semibold text-black
            transition-all duration-200
            hover:-translate-y-0.5
            hover:shadow-lg hover:shadow-white/10
            active:scale-95
          "
        >
          Yes, Visit
        </button>

        <button
          onClick={handleCancel}
          className="
            flex-1 rounded-xl
            border border-white/15
            bg-white/5 px-4 py-2.5
            text-sm font-semibold text-white
            transition-all duration-200
            hover:bg-white/10
            active:scale-95
          "
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
