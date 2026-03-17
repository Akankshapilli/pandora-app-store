import { FaBell, FaUserCircle, FaBars } from "react-icons/fa";
import logo from "../../assets/logo.png";
import { Link } from "react-router-dom";
import SearchBar from "../discovery/SearchBar";

export default function Navbar({ toggleSidebar, role }) {
  return (
    <header
      className="flex items-center justify-between px-6 py-4 bg-white border-b border-purple-100"
      style={{ boxShadow: "0 2px 12px rgba(124,58,237,0.07)" }}
    >
      {/* Left: Logo */}
      <div className="flex items-center gap-3">
        <img src={logo} alt="Pandora logo" className="w-32 h-auto" />
      </div>

      {/* Desktop Search */}
      <div className="hidden md:block w-[350px]">
        <SearchBar />
      </div>

      {/* Desktop Right Section */}
      <div className="hidden md:flex items-center gap-6">
        {role === "guest" ? (
          <>
            <Link
              to="/upload"
              className="text-sm text-slate-600 hover:text-purple-600 transition font-medium"
            >
              Upload an App
            </Link>
            <Link
              to="/login"
              className="text-sm text-slate-600 hover:text-purple-600 transition font-medium"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-md hover:shadow-purple-300 hover:opacity-90 transition"
            >
              Register
            </Link>
          </>
        ) : (
          <>
            <Link to="/notifications">
              <FaBell className="text-lg cursor-pointer text-slate-500 hover:text-purple-500 transition" />
            </Link>
            <Link to="/profile">
              <FaUserCircle className="text-2xl cursor-pointer text-slate-500 hover:text-purple-500 transition" />
            </Link>
          </>
        )}
      </div>

      {/* Mobile Hamburger */}
      <button
        onClick={toggleSidebar}
        className="md:hidden text-xl text-slate-600"
      >
        <FaBars />
      </button>
    </header>
  );
}
