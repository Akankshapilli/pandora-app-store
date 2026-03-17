import { useEffect, useState } from "react";
import { getAllApps } from "../../services/appService";
import AppGrid from "../../components/generic/AppGrid";

export default function AllApps() {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    const fetchApps = async () => {
      try {
        const data = await getAllApps();
        const sorted = [...data].sort((a, b) => a.name.localeCompare(b.name));
        setApps(sorted);
      } catch (err) {
        console.error(err);
      }
    };
    fetchApps();
  }, []);

  return (
    <div className="flex justify-center">
      <div className="glass-card w-full max-w-6xl rounded-3xl p-10 space-y-8">
        <h1 className="text-3xl font-bold text-slate-800">All Apps</h1>
        <AppGrid apps={apps} />
      </div>
    </div>
  );
}
