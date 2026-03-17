import { useState } from "react";
import { FaUser, FaLock, FaBell, FaTrash, FaCode } from "react-icons/fa";

export default function Settings() {
  const role = localStorage.getItem("role") || "guest";

  const [profile, setProfile] = useState({
    name: "",
    email: localStorage.getItem("userEmail") || "",
  });

  const [notifications, setNotifications] = useState({
    updates: true,
    reviews: true,
    promotions: false,
  });

  const handleProfileChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleToggle = (field) => {
    setNotifications({ ...notifications, [field]: !notifications[field] });
  };

  const saveProfile = () => {
    localStorage.setItem("userEmail", profile.email);
    alert("Profile updated!");
  };

  const changePassword = () => {
    alert("Password changed!");
  };

  const deleteAccount = () => {
    localStorage.clear();
    alert("Account deleted.");
    window.location.href = "/login";
  };

  const inputStyle = {
    background: "#f5f3ff",
    border: "1.5px solid #e0d9f7",
    borderRadius: "12px",
    color: "#1e1b4b",
  };

  const Toggle = ({ field }) => (
    <button
      onClick={() => handleToggle(field)}
      className={`w-12 h-6 flex items-center rounded-full p-1 transition ${
        notifications[field] ? "bg-purple-500" : "bg-slate-200"
      }`}
    >
      <div
        className={`bg-white w-4 h-4 rounded-full shadow-md transform transition ${
          notifications[field] ? "translate-x-6" : "translate-x-0"
        }`}
      />
    </button>
  );

  return (
    <div className="flex justify-center">
      <div className="glass-card w-full max-w-5xl rounded-3xl p-10 space-y-12">
        <h1 className="text-3xl font-bold text-slate-800">Settings</h1>

        {/* PROFILE */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-lg font-semibold text-slate-800">
            <FaUser className="text-purple-400" /> Profile
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <input
              name="name"
              value={profile.name}
              onChange={handleProfileChange}
              placeholder="Name"
              className="p-3 outline-none placeholder-purple-300"
              style={inputStyle}
            />
            <input
              name="email"
              value={profile.email}
              onChange={handleProfileChange}
              placeholder="Email"
              className="p-3 outline-none placeholder-purple-300"
              style={inputStyle}
            />
          </div>
          <button
            onClick={saveProfile}
            className="px-6 py-2 rounded-xl text-white font-semibold transition"
            style={{
              background: "linear-gradient(135deg, #7c3aed, #6366f1)",
              boxShadow: "0 4px 12px rgba(124,58,237,0.3)",
            }}
          >
            Save Profile
          </button>
        </div>

        {/* PASSWORD */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-lg font-semibold text-slate-800">
            <FaLock className="text-purple-400" /> Password
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {["Current Password", "New Password", "Confirm Password"].map(
              (ph, i) => (
                <input
                  key={i}
                  type="password"
                  placeholder={ph}
                  className="p-3 outline-none placeholder-purple-300"
                  style={inputStyle}
                />
              ),
            )}
          </div>
          <button
            onClick={changePassword}
            className="px-6 py-2 rounded-xl text-white font-semibold transition"
            style={{
              background: "linear-gradient(135deg, #7c3aed, #6366f1)",
              boxShadow: "0 4px 12px rgba(124,58,237,0.3)",
            }}
          >
            Change Password
          </button>
        </div>

        {/* NOTIFICATIONS */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-lg font-semibold text-slate-800">
            <FaBell className="text-purple-400" /> Notifications
          </div>
          <div className="space-y-3">
            {[
              { label: "App Updates", field: "updates" },
              { label: "Review Replies", field: "reviews" },
              { label: "Promotions", field: "promotions" },
            ].map((item) => (
              <div
                key={item.field}
                className="flex justify-between items-center p-4 rounded-2xl"
                style={{ background: "#f5f3ff", border: "1.5px solid #e0d9f7" }}
              >
                <span className="text-slate-700 font-medium">{item.label}</span>
                <Toggle field={item.field} />
              </div>
            ))}
          </div>
        </div>

        {/* DEVELOPER SETTINGS */}
        {role === "developer" && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-lg font-semibold text-slate-800">
              <FaCode className="text-purple-400" /> Developer Settings
            </div>
            <div
              className="p-5 rounded-2xl text-slate-600"
              style={{ background: "#f5f3ff", border: "1.5px solid #e0d9f7" }}
            >
              Manage developer profile, publishing preferences, and API access.
            </div>
          </div>
        )}

        {/* DANGER ZONE */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-lg font-semibold text-red-500">
            <FaTrash /> Danger Zone
          </div>
          <button
            onClick={deleteAccount}
            className="px-6 py-2 rounded-xl text-white font-semibold bg-red-500 hover:bg-red-600 transition"
          >
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}
