import {
  FaUser,
  FaUpload,
  FaDownload,
  FaStar,
  FaCog,
  FaChartLine,
  FaSignOutAlt,
  FaMobile,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { MdDashboard } from "react-icons/md";

export default function Profile() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role") || "guest";

  if (role === "guest") {
    navigate("/login");
    return null;
  }

  const user = {
    name: "Test User",
    email: "test@test.com",
    role: localStorage.getItem("role") || "user",
  };

  const actionButtons = [
    {
      icon: <FaUpload />,
      label: "Upload App",
      path: "/upload",
      color: "text-purple-500",
    },
    {
      icon: <FaDownload />,
      label: "My Downloads",
      path: "/downloads",
      color: "text-indigo-500",
    },
    {
      icon: <FaStar />,
      label: "My Reviews",
      path: "/reviews",
      color: "text-yellow-500",
    },
    {
      icon: <FaCog />,
      label: "Settings",
      path: "/settings",
      color: "text-slate-500",
    },
  ];

  return (
    <div className="flex justify-center">
      <div className="glass-card w-full max-w-5xl rounded-3xl p-10 space-y-10">
        {/* PROFILE HEADER */}
        <div className="flex items-center gap-6">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-3xl text-white"
            style={{
              background: "linear-gradient(135deg, #7c3aed, #6366f1)",
              boxShadow: "0 4px 14px rgba(124,58,237,0.3)",
            }}
          >
            <FaUser />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-800">{user.name}</h1>
            <p className="text-slate-400">{user.email}</p>
            <span
              className="inline-block mt-1 px-3 py-0.5 rounded-full text-xs font-semibold text-purple-700"
              style={{ background: "#f0ebff", border: "1px solid #d4bcfa" }}
            >
              {user.role}
            </span>
          </div>
        </div>

        {/* PROFILE STATS */}
        <div className="grid grid-cols-3 gap-6">
          {[
            { value: "12", label: "Apps Installed" },
            { value: "6", label: "Reviews" },
            { value: "2", label: "Apps Uploaded" },
          ].map((stat, i) => (
            <div
              key={i}
              className="rounded-2xl p-5 text-center"
              style={{ background: "#f5f3ff", border: "1.5px solid #e0d9f7" }}
            >
              <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
              <p className="text-slate-400 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* ACCOUNT ACTIONS */}
        <div>
          <h2 className="text-xl font-semibold text-slate-800 mb-4">Account</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {actionButtons.map((btn, i) => (
              <button
                key={i}
                onClick={() => navigate(btn.path)}
                className="glass-card p-5 rounded-2xl flex items-center gap-4 text-slate-700 font-medium transition text-left"
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "translateY(-2px)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "translateY(0)")
                }
              >
                <span className={`text-xl ${btn.color}`}>{btn.icon}</span>
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* DEVELOPER TOOLS */}
        {role === "developer" && (
          <div>
            <h2 className="text-xl font-semibold text-slate-800 mb-4">
              Developer Tools
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                {
                  icon: <MdDashboard />,
                  label: "Dashboard",
                  path: "/developer/dashboard",
                  color: "text-purple-500",
                },
                {
                  icon: <FaMobile />,
                  label: "Manage Apps",
                  path: "/developer/my-apps",
                  color: "text-indigo-500",
                },
                {
                  icon: <FaChartLine />,
                  label: "Analytics",
                  path: "/developer/analytics/:id",
                  color: "text-emerald-500",
                },
              ].map((btn, i) => (
                <button
                  key={i}
                  onClick={() => navigate(btn.path)}
                  className="glass-card p-5 rounded-2xl flex items-center gap-3 text-slate-700 font-medium transition"
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "translateY(-2px)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "translateY(0)")
                  }
                >
                  <span className={`text-xl ${btn.color}`}>{btn.icon}</span>
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* LOGOUT */}
        <div>
          <button
            onClick={() => navigate("/logout")}
            className="flex items-center gap-3 text-red-400 hover:text-red-500 transition font-medium"
          >
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
