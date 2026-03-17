import { useParams, useNavigate } from "react-router-dom";
import AppEditForm from "../../components/developer/AppEditForm";

export default function EditApp() {
  const { id } = useParams();
  const navigate = useNavigate();

  const role = localStorage.getItem("role") || "guest";
  if (role !== "developer") {
    navigate("/");
    return null;
  }

  const mockApp = {
    id,
    name: "Notion",
    category: "Productivity",
    description: "A note-taking and productivity app.",
    icon: null,
  };

  const handleSave = (formData) => {
    console.log("Saving app:", formData);
    alert("App updated successfully!");
    navigate("/developer/my-apps");
  };

  return (
    <div className="flex justify-center">
      <AppEditForm app={mockApp} onSave={handleSave} />
    </div>
  );
}
