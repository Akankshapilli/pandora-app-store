import { useLocation } from "react-router-dom";
import AppGrid from "../../components/generic/AppGrid";
import { FaSearch } from "react-icons/fa";
import { useEffect, useState } from "react";
import { searchApps } from "../../services/appService";

export default function SearchResults() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const query = params.get("q") || "";

  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        setLoading(true);
        const data = await searchApps(query);
        console.log("SEARCH RESULT:", data); // debug
        setApps(data);
      } catch (err) {
        console.error("Search failed", err);
      } finally {
        setLoading(false);
      }
    };

    if (query) {
      fetchResults();
    } else {
      setApps([]);
      setLoading(false);
    }
  }, [query]);

  return (
    <div className="flex justify-center">
      <div className="glass-card w-full max-w-6xl rounded-3xl p-10 space-y-8">
        {/* HEADER */}
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
            style={{ background: "linear-gradient(135deg, #7c3aed, #6366f1)" }}
          >
            <FaSearch />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Search Results
            </h1>
            <p className="text-slate-400 text-sm">
              Showing results for:{" "}
              <span className="text-slate-700 font-medium">{query}</span>
            </p>
          </div>
        </div>

        {/* RESULTS */}
        {loading ? (
          <div className="text-center text-slate-400">Searching...</div>
        ) : apps.length > 0 ? (
          <AppGrid apps={apps} />
        ) : (
          <div
            className="p-10 text-center rounded-2xl"
            style={{ background: "#f5f3ff", border: "1.5px solid #e0d9f7" }}
          >
            <p className="text-slate-400">No apps found for "{query}"</p>
          </div>
        )}
      </div>
    </div>
  );
}
