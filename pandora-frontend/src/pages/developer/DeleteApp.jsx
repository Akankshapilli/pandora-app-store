import { useParams, useNavigate } from "react-router-dom";
import { FaTrash } from "react-icons/fa";

export default function DeleteApp() {
  const { id } = useParams();
  const navigate = useNavigate();

  const role = localStorage.getItem("role") || "guest";
  if (role !== "developer") {
    navigate("/");
    return null;
  }

  const handleDelete = () => {
    alert(`App ${id} deleted successfully.`);
    navigate("/developer/my-apps");
  };

  return (
    <div className="flex justify-center">
      <div className="glass-card w-full max-w-lg rounded-3xl p-10 space-y-8 text-center">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl mx-auto"
          style={{ background: "linear-gradient(135deg, #ef4444, #f97316)" }}
        >
          <FaTrash />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-slate-800">Delete App</h1>
          <p className="text-slate-400 mt-2">
            Are you sure you want to delete this app? This action cannot be
            undone.
          </p>
        </div>

        <div className="flex gap-4 justify-center">
          <button
            onClick={() => navigate("/developer/my-apps")}
            className="px-6 py-2 rounded-xl font-semibold text-slate-600 transition"
            style={{ background: "#f5f3ff", border: "1.5px solid #e0d9f7" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#ede9fe")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#f5f3ff")}
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            className="px-6 py-2 rounded-xl font-semibold text-white bg-red-500 hover:bg-red-600 transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
