import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaSearch } from "react-icons/fa";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim() !== "") {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <form onSubmit={handleSearch} className="relative w-full max-w-md">
      <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400 text-sm" />
      <input
        id="app-search"
        name="q"
        type="text"
        placeholder="Search apps..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm text-slate-700 placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-300 transition"
        style={{
          background: "#f5f3ff",
          border: "1.5px solid #e0d9f7",
        }}
      />
      <button type="submit" className="hidden" aria-hidden="true" />
    </form>
  );
}
