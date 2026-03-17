import { useNavigate, Navigate } from "react-router-dom";
import { useState } from "react";
import { FaUpload } from "react-icons/fa";

export default function UploadApp() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role") || "guest";

  if (role === "guest") {
    return <Navigate to="/register" replace />;
  }

  const [appData, setAppData] = useState({
    name: "",
    category: "Productivity",
    description: "",
    icon: null,
  });

  const handleChange = (e) => {
    setAppData({ ...appData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setAppData({ ...appData, icon: e.target.files[0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Uploading app:", appData);
    alert("App submitted successfully! You are now a developer.");
    localStorage.setItem("role", "developer");
    window.location.reload();
  };

  const inputStyle = {
    background: "#f5f3ff",
    border: "1.5px solid #e0d9f7",
    borderRadius: "12px",
    color: "#1e1b4b",
  };

  const categories = [
    "Entertainment",
    "Lifestyle",
    "Education",
    "Productivity",
    "Social Apps",
    "Photo & Video",
    "Health & Fitness",
    "Utility Apps",
    "Puzzle",
    "Simulation",
    "Racing",
    "Adventure",
    "Role Playing",
    "Action",
    "Strategy",
    "Board",
  ];

  return (
    <div className="flex justify-center">
      <div className="glass-card w-full max-w-6xl rounded-3xl p-10 space-y-10">
        {/* HEADER */}
        <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
          <span
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
            style={{ background: "linear-gradient(135deg, #7c3aed, #6366f1)" }}
          >
            <FaUpload />
          </span>
          Upload New App
        </h1>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* APP NAME */}
          <div>
            <label className="text-sm font-medium text-slate-600 mb-2 block">
              App Name
            </label>
            <input
              name="name"
              value={appData.name}
              onChange={handleChange}
              required
              placeholder="Enter app name"
              className="w-full p-4 outline-none placeholder-purple-300"
              style={inputStyle}
            />
          </div>

          {/* CATEGORY */}
          <div>
            <label className="text-sm font-medium text-slate-600 mb-2 block">
              Category
            </label>
            <select
              name="category"
              value={appData.category}
              onChange={handleChange}
              className="w-full p-4 outline-none"
              style={inputStyle}
            >
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* DESCRIPTION */}
          <div>
            <label className="text-sm font-medium text-slate-600 mb-2 block">
              Description
            </label>
            <textarea
              name="description"
              value={appData.description}
              onChange={handleChange}
              rows="5"
              placeholder="Describe your app..."
              className="w-full p-4 outline-none placeholder-purple-300 resize-none"
              style={inputStyle}
            />
          </div>

          {/* ICON */}
          <div>
            <label className="text-sm font-medium text-slate-600 mb-2 block">
              App Icon
            </label>
            <label
              className="mt-1 flex flex-col items-center justify-center rounded-2xl p-8 cursor-pointer transition"
              style={{ background: "#f5f3ff", border: "2px dashed #c4b5fd" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.borderColor = "#7c3aed")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.borderColor = "#c4b5fd")
              }
            >
              <FaUpload className="text-3xl mb-3 text-purple-400" />
              <p className="text-sm text-slate-600 font-medium">
                {appData.icon ? appData.icon.name : "Click to upload icon"}
              </p>
              <p className="text-xs text-slate-400 mt-1">
                PNG or JPG recommended
              </p>
              <input
                type="file"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            className="px-8 py-3 rounded-xl text-white font-semibold transition"
            style={{
              background: "linear-gradient(135deg, #7c3aed, #6366f1)",
              boxShadow: "0 4px 14px rgba(124,58,237,0.35)",
            }}
          >
            Submit App
          </button>
        </form>
      </div>
    </div>
  );
}
