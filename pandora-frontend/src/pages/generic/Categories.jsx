import { FaHeartbeat, FaTools } from "react-icons/fa";
import {
  FaHeart,
  FaPlay,
  FaGraduationCap,
  FaBolt,
  FaComments,
  FaCamera,
  FaPuzzlePiece,
  FaFaceSmile,
  FaFlagCheckered,
  FaCompass,
  FaDragon,
  FaCrosshairs,
  FaChessKnight,
  FaDice,
} from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

export default function Categories() {
  const navigate = useNavigate();

  const categoryColors = [
    "from-pink-400 to-purple-500",
    "from-rose-400 to-orange-500",
    "from-yellow-400 to-amber-500",
    "from-blue-400 to-indigo-500",
    "from-purple-400 to-pink-500",
    "from-orange-400 to-yellow-500",
    "from-green-400 to-emerald-500",
    "from-amber-400 to-orange-500",
    "from-indigo-400 to-blue-500",
    "from-emerald-400 to-teal-500",
    "from-red-400 to-orange-500",
    "from-teal-400 to-cyan-500",
    "from-lime-400 to-green-500",
    "from-fuchsia-400 to-purple-500",
    "from-cyan-400 to-blue-500",
    "from-violet-400 to-indigo-500",
  ];

  const categories = [
    { name: "Entertainment", icon: <FaPlay /> },
    { name: "Lifestyle", icon: <FaHeart /> },
    { name: "Education", icon: <FaGraduationCap /> },
    { name: "Productivity", icon: <FaBolt /> },
    { name: "Social Apps", icon: <FaComments /> },
    { name: "Photo & Video", icon: <FaCamera /> },
    { name: "Health & Fitness", icon: <FaHeartbeat /> },
    { name: "Utility Apps", icon: <FaTools /> },
    { name: "Puzzle", icon: <FaPuzzlePiece /> },
    { name: "Simulation", icon: <FaFaceSmile /> },
    { name: "Racing", icon: <FaFlagCheckered /> },
    { name: "Adventure", icon: <FaCompass /> },
    { name: "Role Playing", icon: <FaDragon /> },
    { name: "Action", icon: <FaCrosshairs /> },
    { name: "Strategy", icon: <FaChessKnight /> },
    { name: "Board", icon: <FaDice /> },
  ];

  const appCategories = categories.slice(0, 8);
  const gameCategories = categories.slice(8);

  const renderGrid = (items, startIndex) => (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {items.map((cat, index) => (
        <div
          key={index}
          onClick={() => navigate(`/apps/${cat.name}`)}
          className="relative h-32 rounded-2xl overflow-hidden cursor-pointer"
          style={{
            boxShadow:
              "6px 8px 24px rgba(0,0,0,0.1), 0 2px 0 rgba(255,255,255,0.6) inset",
            transition: "transform 0.2s, box-shadow 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.04)";
            e.currentTarget.style.boxShadow = "8px 12px 32px rgba(0,0,0,0.15)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow =
              "6px 8px 24px rgba(0,0,0,0.1), 0 2px 0 rgba(255,255,255,0.6) inset";
          }}
        >
          {/* Gradient layer */}
          <div
            className={`absolute inset-0 bg-gradient-to-br ${categoryColors[startIndex + index]} opacity-90`}
          />
          {/* Top highlight */}
          <div className="absolute inset-x-0 top-0 h-1 bg-white/30 rounded-t-2xl" />
          {/* Icon */}
          <div className="absolute right-5 top-5 text-white/30 text-4xl">
            {cat.icon}
          </div>
          {/* Title */}
          <div className="absolute bottom-4 left-5">
            <h2 className="text-lg font-semibold text-white drop-shadow-sm">
              {cat.name}
            </h2>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="space-y-14">
      {/* Apps */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-800">
          Apps <span className="text-slate-300">›</span>
        </h2>
        {renderGrid(appCategories, 0)}
      </div>

      {/* Games */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-800">
          Games <span className="text-slate-300">›</span>
        </h2>
        {renderGrid(gameCategories, 8)}
      </div>
    </div>
  );
}
