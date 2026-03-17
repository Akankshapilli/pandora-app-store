import { FaStar, FaDownload, FaCheck } from "react-icons/fa";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import NotificationsCard from "./NotificationsCard";

export default function AppCard({ app }) {
  const navigate = useNavigate();

  const [installing, setInstalling] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [notification, setNotification] = useState("");

  const role = localStorage.getItem("role") || "guest";

  const openApp = () => {
    navigate(`/app/${app.id}`);
  };

  const handleInstall = (e) => {
    e.stopPropagation(); // ✅ prevents card click

    if (role === "guest") {
      navigate("/login");
      return;
    }

    if (installed) return;

    setInstalling(true);
    setNotification(`${app.name} download started`);

    let current = 0;

    const interval = setInterval(() => {
      current += 1;
      setProgress(current);

      if (current >= 100) {
        clearInterval(interval);
        setInstalling(false);
        setInstalled(true);

        // ✅ SAVE DOWNLOAD
        const user = localStorage.getItem("userEmail");
        const existing = JSON.parse(localStorage.getItem("downloads")) || {};
        if (!existing[user]) existing[user] = [];
        existing[user].push(app);
        localStorage.setItem("downloads", JSON.stringify(existing));

        // ✅ SAVE NOTIFICATION
        const notifications =
          JSON.parse(localStorage.getItem("notifications")) || [];

        notifications.unshift({
          id: Date.now(),
          type: "install",
          appName: app.name,
          message: `${app.name} installed successfully`,
          time: new Date().toISOString(),
        });

        localStorage.setItem("notifications", JSON.stringify(notifications));

        setNotification(`${app.name} installed successfully`);
      }
    }, 25);
  };

  const radius = 16;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <>
      {/* Toast Notification */}
      {notification && (
        <NotificationsCard
          message={notification}
          onClose={() => setNotification("")}
        />
      )}

      {/* CARD */}
      <div
        onClick={openApp}
        className="glass-card px-5 py-4 rounded-2xl flex items-center justify-between cursor-pointer"
        style={{ transition: "box-shadow 0.2s, transform 0.2s" }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.transform = "translateY(-2px)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.transform = "translateY(0)")
        }
      >
        {/* LEFT SIDE */}
        <div className="flex items-center gap-4">
          <img
            src={
              app.iconUrl ||
              app.icon ||
              "https://cdn-icons-png.flaticon.com/512/847/847969.png"
            }
            alt={app.name}
            className="w-12 h-12 aspect-square object-cover rounded-2xl shadow-sm"
          />

          <div>
            <h3 className="font-semibold text-sm text-slate-800 truncate max-w-[110px]">
              {app.name}
            </h3>

            <p className="text-xs text-slate-400">{app.category}</p>

            <div className="flex items-center gap-4 text-xs text-slate-400 mt-1">
              <span className="flex items-center gap-1">
                <FaStar className="text-yellow-400 text-[10px]" />
                {app.rating}
              </span>

              <span className="flex items-center gap-1">
                <FaDownload className="text-[10px]" />
                {app.installs}
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center justify-center w-12 h-12">
          {/* INSTALL BUTTON */}
          {!installing && !installed && (
            <button
              onClick={handleInstall}
              className="px-4 py-1.5 text-xs rounded-full font-semibold text-white transition"
              style={{
                background: "linear-gradient(135deg, #7c3aed, #6366f1)",
                boxShadow: "0 3px 10px rgba(124,58,237,0.3)",
              }}
            >
              Install
            </button>
          )}

          {/* PROGRESS */}
          {installing && (
            <div className="relative w-10 h-10">
              <svg width="40" height="40" className="-rotate-90">
                <circle
                  cx="20"
                  cy="20"
                  r={radius}
                  stroke="#e0d9f7"
                  strokeWidth="4"
                  fill="transparent"
                />
                <circle
                  cx="20"
                  cy="20"
                  r={radius}
                  stroke="url(#grad)"
                  strokeWidth="4"
                  fill="transparent"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                  strokeLinecap="round"
                  className="transition-all duration-75"
                />
                <defs>
                  <linearGradient id="grad">
                    <stop offset="0%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#6366f1" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          )}

          {/* INSTALLED */}
          {installed && (
            <span className="text-emerald-500 text-xs flex items-center gap-1 font-medium">
              <FaCheck />
              Installed
            </span>
          )}
        </div>
      </div>
    </>
  );
}
