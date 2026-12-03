import { useEffect, useState } from "react";
import { MdOutlineFiberNew } from "react-icons/md";

const NEW_PORTFOLIO_URL = import.meta.env.VITE_NEW_PORTFOLIO_URL;
const SESSION_KEY = import.meta.env.VITE_Session_Storage_Key;
const EXPIRY_TIME = parseInt(import.meta.env.VITE_Expiry_Time);

export default function PortfolioRedirectToast() {
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const storedSession = sessionStorage.getItem(SESSION_KEY);

    if (storedSession) {
      try {
        const session = JSON.parse(storedSession);

        if (session.expiry > Date.now()) {
          return;
        }

        sessionStorage.removeItem(SESSION_KEY);
      } catch {
        sessionStorage.removeItem(SESSION_KEY);
      }
    }

    const timer = setTimeout(() => {
      setShowToast(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const saveSession = () => {
    console.log(EXPIRY_TIME);
    const session = {
      token: crypto.randomUUID(),
      expiry: Date.now() + EXPIRY_TIME,
    };

    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  };

  const handleVisit = () => {
    saveSession();

    if (NEW_PORTFOLIO_URL) {
      console.log("Redirecting to new portfolio:", NEW_PORTFOLIO_URL);
      window.location.href = NEW_PORTFOLIO_URL;
    }
  };

  const handleCancel = () => {
    saveSession();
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
      <div className="flex items-center gap-3">
        <MdOutlineFiberNew
          className="
            flex h-11 w-11 shrink-0 items-center justify-center
            rounded-xl
            bg-white/10
            text-[#07effe]
            text-xl
          "
        />

        <div>
          <h3 className="text-sm font-semibold">
            Explore the beta version of our new website
          </h3>

          <p className="mt-1 text-xs leading-relaxed text-white/70">
            Would you like to visit my new portfolio website?
          </p>
        </div>
      </div>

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
