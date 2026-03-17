import { useState } from "react";
import { registerUser } from "../../services/authService";
import AuthLayout from "../../components/layout/AuthLayout";
import { Link } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Form data:", form);
    try {
      await registerUser(form);
      toast.success("Account created successfully!");
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      toast.error("Registration failed");
    }
  };

  return (
    <AuthLayout>
      <h2 className="text-3xl font-semibold text-slate-800 mb-2">
        Create Your Account
      </h2>
      <p className="text-slate-500 mb-6">Sign up to get started</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <FaUser className="absolute left-3 top-4 text-purple-400" />
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            className="w-full pl-9 p-3 rounded-xl text-slate-700 placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-300 transition"
            style={{ background: "#f5f3ff", border: "1.5px solid #e0d9f7" }}
            onChange={handleChange}
          />
        </div>

        <div className="relative">
          <FaEnvelope className="absolute left-3 top-4 text-purple-400" />
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full pl-9 p-3 rounded-xl text-slate-700 placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-300 transition"
            style={{ background: "#f5f3ff", border: "1.5px solid #e0d9f7" }}
            onChange={handleChange}
          />
        </div>

        <div className="relative">
          <FaLock className="absolute left-3 top-4 text-purple-400" />
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full pl-9 p-3 rounded-xl text-slate-700 placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-300 transition"
            style={{ background: "#f5f3ff", border: "1.5px solid #e0d9f7" }}
            onChange={handleChange}
          />
        </div>

        <button
          className="w-full py-3 rounded-xl text-white font-semibold transition"
          style={{
            background: "linear-gradient(135deg, #7c3aed, #6366f1)",
            boxShadow: "0 4px 14px rgba(124,58,237,0.35)",
          }}
        >
          Register
        </button>
      </form>

      <p className="text-slate-400 mt-6 text-center text-sm">
        Already have an account?{" "}
        <Link
          to="/login"
          className="text-purple-500 hover:underline font-medium"
        >
          Login
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Register;
