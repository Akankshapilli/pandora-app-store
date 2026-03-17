import { useState } from "react";

export default function CategoryTabs({ categories, onSelect }) {
  const [active, setActive] = useState("All");

  const handleClick = (category) => {
    setActive(category);
    onSelect(category);
  };

  return (
    <div className="flex gap-3 overflow-x-auto scrollbar-hide">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => handleClick(category)}
          className={`px-4 py-2 rounded-xl whitespace-nowrap transition text-sm font-medium ${
            active === category
              ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-md shadow-purple-200"
              : "bg-white text-slate-600 hover:bg-purple-50 hover:text-purple-600"
          }`}
          style={active !== category ? { border: "1.5px solid #e0d9f7" } : {}}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
