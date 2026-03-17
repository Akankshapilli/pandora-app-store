import { useState } from "react";
import {
  FaBell,
  FaDownload,
  FaStar,
  FaSyncAlt,
  FaCommentDots,
} from "react-icons/fa";

export default function Notifications() {
  const [notifications] = useState([
    {
      id: 1,
      icon: <FaDownload className="text-purple-500" />,
      bg: "#f0ebff",
      title: "App Installed",
      message: "Notion was installed successfully.",
      time: "2 hours ago",
    },
    {
      id: 2,
      icon: <FaSyncAlt className="text-indigo-500" />,
      bg: "#eef2ff",
      title: "Update Available",
      message: "Spotify has a new update available.",
      time: "5 hours ago",
    },
    {
      id: 3,
      icon: <FaStar className="text-yellow-500" />,
      bg: "#fffbeb",
      title: "Review Reminder",
      message: "Enjoying Duolingo? Leave a review.",
      time: "1 day ago",
    },
    {
      id: 4,
      icon: <FaCommentDots className="text-pink-500" />,
      bg: "#fdf2f8",
      title: "Developer Reply",
      message: "The developer replied to your review on FocusFlow.",
      time: "2 days ago",
    },
    {
      id: 5,
      icon: <FaBell className="text-emerald-500" />,
      bg: "#ecfdf5",
      title: "New App Trending",
      message: "TaskZen is trending in Productivity.",
      time: "3 days ago",
    },
  ]);

  return (
    <div className="flex justify-center">
      <div className="glass-card w-full max-w-5xl rounded-3xl p-10 space-y-8">
        {/* PAGE HEADER */}
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
            style={{ background: "linear-gradient(135deg, #7c3aed, #6366f1)" }}
          >
            <FaBell />
          </div>
          <h1 className="text-3xl font-bold text-slate-800">Notifications</h1>
        </div>

        {/* EMPTY STATE */}
        {notifications.length === 0 && (
          <div
            className="p-12 text-center rounded-2xl"
            style={{ background: "#f5f3ff", border: "1.5px solid #e0d9f7" }}
          >
            <p className="text-slate-400">
              You're all caught up. No notifications yet.
            </p>
          </div>
        )}

        {/* NOTIFICATIONS LIST */}
        <div className="space-y-3">
          {notifications.map((note) => (
            <div
              key={note.id}
              className="p-5 rounded-2xl flex items-start gap-4 cursor-pointer"
              style={{
                background: "#ffffff",
                border: "1.5px solid #e0d9f7",
                boxShadow: "0 2px 10px rgba(124,58,237,0.06)",
                transition: "transform 0.15s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "translateX(4px)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "translateX(0)")
              }
            >
              {/* ICON */}
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-lg"
                style={{ background: note.bg }}
              >
                {note.icon}
              </div>

              {/* CONTENT */}
              <div className="flex-1">
                <h3 className="font-semibold text-slate-800">{note.title}</h3>
                <p className="text-sm text-slate-400 mt-1">{note.message}</p>
              </div>

              {/* TIME */}
              <span className="text-xs text-slate-400 whitespace-nowrap">
                {note.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
