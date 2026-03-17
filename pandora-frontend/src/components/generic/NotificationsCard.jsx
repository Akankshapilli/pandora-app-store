import { useEffect } from "react";

export default function NotificationsCard({ message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3500);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      className="fixed bottom-6 right-6 px-6 py-4 rounded-2xl flex items-center gap-3 z-50"
      style={{
        background: "#ffffff",
        boxShadow:
          "8px 8px 24px rgba(124,58,237,0.15), 0 4px 16px rgba(0,0,0,0.08)",
        border: "1.5px solid rgba(224,217,247,0.9)",
      }}
    >
      <span className="text-purple-500 text-lg">🔔</span>
      <p className="text-sm text-slate-700 font-medium">{message}</p>
    </div>
  );
}
