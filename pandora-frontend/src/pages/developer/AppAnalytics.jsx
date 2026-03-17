import { useParams, useNavigate } from "react-router-dom";
import { FaDownload, FaStar, FaChartLine } from "react-icons/fa";
import AnalyticsChart from "../../components/developer/AnalyticsChart";

export default function AppAnalytics() {
  const { id } = useParams();
  const navigate = useNavigate();

  const role = localStorage.getItem("role") || "guest";
  if (role !== "developer") {
    navigate("/");
    return null;
  }

  const app = {
    id,
    name: "Notion",
    downloads: "79k",
    rating: 4.8,
    reviews: 124,
  };

  const chartData = [
    { day: "Mon", downloads: 120 },
    { day: "Tue", downloads: 180 },
    { day: "Wed", downloads: 260 },
    { day: "Thu", downloads: 310 },
    { day: "Fri", downloads: 420 },
    { day: "Sat", downloads: 390 },
    { day: "Sun", downloads: 450 },
  ];

  const statCards = [
    {
      icon: <FaDownload />,
      value: app.downloads,
      label: "Total Downloads",
      bg: "#f0ebff",
      iconColor: "text-purple-500",
    },
    {
      icon: <FaStar />,
      value: app.rating,
      label: "Average Rating",
      bg: "#fffbeb",
      iconColor: "text-yellow-500",
    },
    {
      icon: <FaChartLine />,
      value: app.reviews,
      label: "Reviews",
      bg: "#eef2ff",
      iconColor: "text-indigo-500",
    },
  ];

  return (
    <div className="flex justify-center">
      <div className="glass-card w-full max-w-6xl rounded-3xl p-10 space-y-10">
        {/* HEADER */}
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
            style={{ background: "linear-gradient(135deg, #7c3aed, #6366f1)" }}
          >
            <FaChartLine />
          </div>
          <h1 className="text-3xl font-bold text-slate-800">
            {app.name} Analytics
          </h1>
        </div>

        {/* STATS */}
        <div className="grid md:grid-cols-3 gap-6">
          {statCards.map((s, i) => (
            <div
              key={i}
              className="rounded-2xl p-6 text-center"
              style={{
                background: s.bg,
                border: "1.5px solid rgba(224,217,247,0.8)",
              }}
            >
              <span className={`text-2xl ${s.iconColor} block mb-2`}>
                {s.icon}
              </span>
              <p className="text-2xl font-bold text-slate-800">{s.value}</p>
              <p className="text-slate-400 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* DOWNLOAD CHART */}
        <AnalyticsChart data={chartData} />
      </div>
    </div>
  );
}
