import { useState } from "react";
import { FaSave, FaUpload } from "react-icons/fa";

export default function EditApp({ app, onSave }) {
  const [formData, setFormData] = useState({
    name: app.name,
    category: app.category,
    description: app.description || "",
    icon: app.icon || null,
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, icon: e.target.files[0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const inputStyle = {
    background: "#f5f3ff",
    border: "1.5px solid #e0d9f7",
    borderRadius: "12px",
    color: "#1e1b4b",
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-card w-full max-w-5xl mx-auto rounded-3xl p-10 space-y-8"
    >
      <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
        <span
          className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
          style={{ background: "linear-gradient(135deg, #7c3aed, #6366f1)" }}
        >
          <FaUpload />
        </span>
        Edit App
      </h1>

      {/* APP NAME */}
      <div>
        <label className="text-sm font-medium text-slate-600 mb-2 block">
          App Name
        </label>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full p-3 outline-none"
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
          value={formData.category}
          onChange={handleChange}
          className="w-full p-3 outline-none"
          style={inputStyle}
        >
          <option>Productivity</option>
          <option>Education</option>
          <option>Entertainment</option>
          <option>Photo & Video</option>
          <option>Social Apps</option>
        </select>
      </div>

      {/* DESCRIPTION */}
      <div>
        <label className="text-sm font-medium text-slate-600 mb-2 block">
          Description
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="4"
          className="w-full p-3 outline-none resize-none"
          style={inputStyle}
        />
      </div>

      {/* ICON */}
      <div>
        <label className="text-sm font-medium text-slate-600 mb-2 block">
          App Icon
        </label>
        <label
          className="mt-1 flex flex-col items-center justify-center rounded-2xl p-6 cursor-pointer transition"
          style={{ background: "#f5f3ff", border: "2px dashed #c4b5fd" }}
          onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#7c3aed")}
          onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#c4b5fd")}
        >
          <FaUpload className="text-purple-400 text-xl mb-2" />
          <p className="text-sm text-slate-500">Click to upload new icon</p>
          <input type="file" className="hidden" onChange={handleFileChange} />
        </label>
      </div>

      {/* SAVE */}
      <button
        type="submit"
        className="flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold transition"
        style={{
          background: "linear-gradient(135deg, #7c3aed, #6366f1)",
          boxShadow: "0 4px 14px rgba(124,58,237,0.35)",
        }}
      >
        <FaSave />
        Save Changes
      </button>
    </form>
  );
}
