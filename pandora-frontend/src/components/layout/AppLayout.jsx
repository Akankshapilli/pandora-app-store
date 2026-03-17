import { useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { Outlet, Link } from "react-router-dom";
import SearchBar from "../discovery/SearchBar";

export default function AppLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [role, setRole] = useState(localStorage.getItem("role") || "guest");

  const toggleSidebar = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <div
      className="h-screen text-slate-800 flex flex-col overflow-hidden relative"
      style={{
        background:
          "linear-gradient(135deg, #eef2ff 0%, #f5f0ff 50%, #ede9fe 100%)",
      }}
    >
      {/* Content wrapper */}
      <div className="relative flex flex-col h-full">
        {/* Navbar */}
        <Navbar toggleSidebar={toggleSidebar} role={role} />

        {/* MOBILE DROPDOWN MENU */}
        {menuOpen && (
          <div className="md:hidden bg-white border-b border-purple-100 px-6 py-6 flex flex-col gap-6 animate-fade-in shadow-md">
            {/* Search */}
            <SearchBar />

            {/* Auth Links */}
            {role === "guest" ? (
              <>
                <Link
                  to="/login"
                  className="text-center text-slate-600 hover:text-purple-600"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-4 py-2 rounded-xl text-center font-semibold"
                >
                  Register
                </Link>
              </>
            ) : (
              <div className="flex justify-center gap-6 text-slate-600">
                <span>🔔</span>
                <span>👤</span>
              </div>
            )}

            {/* Sidebar navigation */}
            <Sidebar mobile />
          </div>
        )}

        {/* Main Layout */}
        <div className="flex flex-1 overflow-hidden">
          {/* Desktop Sidebar */}
          <div className="hidden md:block h-full">
            <Sidebar />
          </div>

          {/* Page Content */}
          <main className="flex-1 overflow-y-auto p-10">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
