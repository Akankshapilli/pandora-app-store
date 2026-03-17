import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEdit, FaTrash, FaMobile, FaChartLine } from "react-icons/fa";
import AppCard from "../../components/generic/AppCard";

export default function DeveloperMyApps() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role") || "guest";

  if (role !== "developer") {
    navigate("/");
    return null;
  }

  const [apps] = useState([
    {
      id: 1,
      name: "Notion",
      icon: "https://play-lh.googleusercontent.com/hoVBnPBRehmXsCqESLXRH2E3OTxklkwKZlb1psn7imm0VUSobn2nevS9RRFWb9GM4-o",
      category: "Productivity",
      rating: 4.8,
      downloads: "79k",
    },
    {
      id: 2,
      name: "FocusFlow",
      icon: "https://cdn-icons-png.flaticon.com/512/5968/5968705.png",
      category: "Productivity",
      rating: 4.6,
      downloads: "12k",
    },
  ]);

  return (
    <div className="space-y-10">
      {/* PAGE HEADER */}
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
          style={{ background: "linear-gradient(135deg, #7c3aed, #6366f1)" }}
        >
          <FaMobile />
        </div>
        <h1 className="text-3xl font-bold text-slate-800">My Apps</h1>
      </div>

      {/* NO APPS */}
      {apps.length === 0 && (
        <div
          className="p-12 text-center rounded-2xl"
          style={{ background: "#f5f3ff", border: "1.5px solid #e0d9f7" }}
        >
          <p className="text-slate-400 mb-4">
            You haven't uploaded any apps yet.
          </p>
          <button
            onClick={() => navigate("/upload")}
            className="px-6 py-2 rounded-xl text-white font-semibold"
            style={{
              background: "linear-gradient(135deg, #7c3aed, #6366f1)",
              boxShadow: "0 4px 12px rgba(124,58,237,0.3)",
            }}
          >
            Upload Your First App
          </button>
        </div>
      )}

      {/* APPS LIST */}
      <div className="space-y-4">
        {apps.map((app) => (
          <div
            key={app.id}
            className="glass-card p-4 rounded-2xl flex items-center justify-between"
          >
            {/* APP CARD */}
            <div className="flex-1">
              <AppCard app={app} />
            </div>

            {/* ACTIONS */}
            <div className="flex items-center gap-3 ml-6">
              <button
                onClick={() => navigate(`/developer/edit/${app.id}`)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-slate-600 font-medium transition text-sm"
                style={{ background: "#f5f3ff", border: "1.5px solid #e0d9f7" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#ede9fe")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "#f5f3ff")
                }
              >
                <FaEdit /> Edit
              </button>
              <button
                onClick={() => navigate(`/developer/analytics/${app.id}`)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-purple-600 font-medium transition text-sm"
                style={{ background: "#f0ebff", border: "1.5px solid #d4bcfa" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#e9d5ff")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "#f0ebff")
                }
              >
                <FaChartLine /> Analytics
              </button>
              <button
                onClick={() => navigate(`/developer/delete/${app.id}`)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-red-500 font-medium transition text-sm"
                style={{ background: "#fff1f2", border: "1.5px solid #fecdd3" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#fee2e2")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "#fff1f2")
                }
              >
                <FaTrash /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
