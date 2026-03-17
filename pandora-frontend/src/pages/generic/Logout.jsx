import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.removeItem("role");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userId");
    navigate("/");
  }, []);

  return (
    <div className="flex justify-center items-center h-screen">
      <p className="text-slate-400">Logging out...</p>
    </div>
  );
}
