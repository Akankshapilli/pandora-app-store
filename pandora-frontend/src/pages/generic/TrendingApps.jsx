import { useState, useEffect } from "react";
import { getAllApps } from "../../services/appService";
import AppGrid from "../../components/generic/AppGrid";
import { FaFire } from "react-icons/fa";

export default function TrendingApps() {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    const fetchApps = async () => {
      try {
        const data = await getAllApps();
        const trending = data
          .sort((a, b) => b.downloads - a.downloads)
          .slice(0, 6);
        setApps(trending);
      } catch (err) {
        console.error("Error loading apps", err);
      }
    };
    fetchApps();
  }, []);

  return (
    <div className="flex justify-center">
      <div className="glass-card w-full max-w-6xl rounded-3xl p-10 space-y-8">
        {/* HEADER */}
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
            style={{ background: "linear-gradient(135deg, #f97316, #ef4444)" }}
          >
            <FaFire />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Trending Apps</h1>
            <p className="text-slate-400 text-sm">
              Apps that are currently gaining popularity.
            </p>
          </div>
        </div>

        {/* GRID */}
        <AppGrid apps={apps} />
      </div>
    </div>
  );
}
