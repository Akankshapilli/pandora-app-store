import { useNavigate } from "react-router-dom";

export default function SectionContainer({ title, children }) {
  const navigate = useNavigate();

  const handleViewAll = () => {
    if (title === "Top Apps") navigate("/top-apps");
    else if (title === "Trending Apps") navigate("/trending");
    else if (title === "New Apps") navigate("/new-apps");
  };

  return (
    <section className="space-y-6">
      {/* Section Title */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          {title}
          <span className="text-slate-300 text-lg">›</span>
        </h2>
        <button
          onClick={handleViewAll}
          className="text-purple-500 text-sm font-medium hover:text-purple-700 transition"
        >
          View All
        </button>
      </div>

      {/* Section Content */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {children}
      </div>
    </section>
  );
}
