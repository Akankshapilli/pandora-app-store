import { useNavigate } from "react-router-dom";
import {
  FaMobile,
  FaDownload,
  FaStar,
  FaComments,
  FaPlus,
  FaChartLine,
} from "react-icons/fa";

export default function DeveloperDashboard() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role") || "guest";

  if (role !== "developer") {
    navigate("/");
    return null;
  }

  const stats = { apps: 3, downloads: "171k", reviews: 124, rating: 4.7 };

  const topApps = [
    { id: 1, name: "Notion", downloads: "79k", rating: 4.8 },
    { id: 2, name: "FocusFlow", downloads: "62k", rating: 4.7 },
    { id: 3, name: "TaskZen", downloads: "30k", rating: 4.6 },
  ];

  const statCards = [
    {
      icon: <FaMobile />,
      value: stats.apps,
      label: "Apps Published",
      gradient: "from-purple-500 to-indigo-500",
      bg: "#f0ebff",
    },
    {
      icon: <FaDownload />,
      value: stats.downloads,
      label: "Total Downloads",
      gradient: "from-indigo-500 to-blue-500",
      bg: "#eef2ff",
    },
    {
      icon: <FaComments />,
      value: stats.reviews,
      label: "Reviews",
      gradient: "from-pink-500 to-rose-500",
      bg: "#fdf2f8",
    },
    {
      icon: <FaStar />,
      value: stats.rating,
      label: "Avg Rating",
      gradient: "from-yellow-500 to-amber-500",
      bg: "#fffbeb",
    },
  ];

  return (
    <div className="flex justify-center">
      <div className="glass-card w-full max-w-6xl rounded-3xl p-10 space-y-12">
        {/* PAGE HEADER */}
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
            style={{ background: "linear-gradient(135deg, #7c3aed, #6366f1)" }}
          >
            <FaChartLine />
          </div>
          <h1 className="text-3xl font-bold text-slate-800">
            Developer Dashboard
          </h1>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {statCards.map((s, i) => (
            <div
              key={i}
              className="rounded-2xl p-6 text-center"
              style={{
                background: s.bg,
                border: "1.5px solid rgba(224,217,247,0.8)",
              }}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center text-white mx-auto mb-3 bg-gradient-to-br ${s.gradient}`}
              >
                {s.icon}
              </div>
              <p className="text-2xl font-bold text-slate-800">{s.value}</p>
              <p className="text-slate-400 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* QUICK ACTIONS */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-slate-800">
            Quick Actions
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { icon: <FaPlus />, label: "Upload New App", path: "/upload" },
              {
                icon: <FaMobile />,
                label: "Manage My Apps",
                path: "/developer/my-apps",
              },
              {
                icon: <FaChartLine />,
                label: "Explore Marketplace",
                path: "/apps",
              },
            ].map((btn, i) => (
              <button
                key={i}
                onClick={() => navigate(btn.path)}
                className="glass-card p-5 rounded-2xl flex items-center gap-3 text-slate-700 font-medium transition text-left"
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "translateY(-2px)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "translateY(0)")
                }
              >
                <span className="text-purple-400 text-lg">{btn.icon}</span>
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* TOP APPS */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-slate-800">
            Top Performing Apps
          </h2>
          <div className="space-y-3">
            {topApps.map((app) => (
              <div
                key={app.id}
                className="p-5 rounded-2xl flex justify-between items-center"
                style={{ background: "#f5f3ff", border: "1.5px solid #e0d9f7" }}
              >
                <div>
                  <h3 className="font-semibold text-slate-800">{app.name}</h3>
                  <div className="flex gap-4 text-sm text-slate-400 mt-1">
                    <span className="flex items-center gap-1">
                      <FaDownload className="text-xs" />
                      {app.downloads}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaStar className="text-yellow-400 text-xs" />
                      {app.rating}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => navigate(`/developer/edit/${app.id}`)}
                  className="text-sm text-purple-500 hover:text-purple-700 font-medium transition"
                >
                  View
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
