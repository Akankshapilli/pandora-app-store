import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import AppGrid from "../../components/generic/AppGrid";
import { getAllApps } from "../../services/appService";

export default function Apps() {
  const { category } = useParams();
  const [apps, setApps] = useState([]);

  useEffect(() => {
    const fetchApps = async () => {
      try {
        const data = await getAllApps();
        console.log("Apps from backend:", data);

        const formattedApps = data.map((app) => ({
          id: app.id,
          name: app.name,
          icon: app.iconUrl,
          category: app.category,
          rating: app.rating,
          downloads: app.installs,
        }));

        setApps(formattedApps);
      } catch (error) {
        console.error("Failed to load apps:", error);
      }
    };
    fetchApps();
  }, []);

  const filteredApps = category
    ? apps.filter(
        (app) => app.category?.toLowerCase() === category?.toLowerCase(),
      )
    : apps;

  return (
    <div className="space-y-10">
      {/* PAGE HEADER */}
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          {category ? category : "All Apps"}
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          {category
            ? `Apps in the ${category} category`
            : "Discover tools, games, productivity apps and more"}
        </p>
      </div>

      {filteredApps.length > 0 ? (
        <AppGrid apps={filteredApps} />
      ) : (
        <div
          className="p-12 text-center rounded-2xl"
          style={{ background: "#f5f3ff", border: "1.5px solid #e0d9f7" }}
        >
          <p className="text-slate-400">
            No apps available in this category yet.
          </p>
        </div>
      )}
    </div>
  );
}
