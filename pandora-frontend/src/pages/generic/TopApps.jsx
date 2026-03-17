import { useState, useEffect } from "react";
import { getAllApps } from "../../services/appService";
import AppGrid from "../../components/generic/AppGrid";
import { FaStar } from "react-icons/fa";

export default function TopApps() {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    const fetchApps = async () => {
      try {
        const data = await getAllApps();
        const top = data.sort((a, b) => b.rating - a.rating).slice(0, 6);
        setApps(top);
      } catch (err) {
        console.error(err);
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
            style={{ background: "linear-gradient(135deg, #f59e0b, #f97316)" }}
          >
            <FaStar />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Top Apps</h1>
            <p className="text-slate-400 text-sm">
              Highest rated and most downloaded apps on the platform.
            </p>
          </div>
        </div>

        {/* GRID */}
        <AppGrid apps={apps} />
      </div>
    </div>
  );
}
