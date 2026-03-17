import heroImage from "../../assets/hero-banner.png";
import { Link } from "react-router-dom";

export default function HeroBanner() {
  return (
    <div
      className="relative rounded-3xl p-10 md:p-12 flex items-center justify-between overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #7c3aed 0%, #6366f1 60%, #818cf8 100%)",
        boxShadow:
          "8px 12px 32px rgba(124,58,237,0.25), 0 4px 16px rgba(0,0,0,0.08)",
      }}
    >
      {/* Soft clay highlight on top */}
      <div className="absolute inset-x-0 top-0 h-1 bg-white/20 rounded-t-3xl" />

      {/* LEFT CONTENT */}
      <div className="max-w-xl z-10">
        <h1 className="text-4xl font-bold text-white mb-4">
          Discover Amazing Apps
        </h1>
        <p className="text-white/80 mb-6">
          Browse top apps, trending apps, and new releases to boost your
          productivity.
        </p>
        <Link
          to="/apps"
          className="inline-block px-6 py-3 rounded-xl font-semibold text-sm transition"
          style={{
            background: "#ffffff",
            color: "#7c3aed",
            boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
          }}
        >
          Browse Apps
        </Link>
      </div>

      {/* RIGHT IMAGE */}
      <img
        src={heroImage}
        alt="Hero"
        className="absolute right-0 bottom-0 w-[220px] md:w-[340px] opacity-80 md:opacity-100 blur-sm md:blur-none pointer-events-none"
      />
    </div>
  );
}
