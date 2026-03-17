import { FaHome, FaThLarge, FaFire, FaStar } from "react-icons/fa";
import { BsStars } from "react-icons/bs";
import { getRole } from "../../services/getRole";
import { NavLink } from "react-router-dom";

export default function Sidebar({ mobile = false }) {
  const role = getRole();

  /*
  Guest Navigation
  */
  const guestMenu = [
    { label: "Home", icon: <FaHome />, path: "/" },
    { label: "Categories", icon: <FaThLarge />, path: "/categories" },
    { label: "Trending Apps", icon: <FaFire />, path: "/trending" },
    { label: "Top Apps", icon: <FaStar />, path: "/top-apps" },
    { label: "New Apps", icon: <BsStars />, path: "/new-apps" },
  ];

  /*
  User Navigation
  */
  const userMenu = [...guestMenu];

  /*
  Developer Navigation
  */
  const developerMenu = [...userMenu];

  /*
  Select menu depending on role
  */
  let menu = guestMenu;
  if (role === "user") menu = userMenu;
  if (role === "developer") menu = developerMenu;

  return (
    <aside
      className={`
        flex flex-col p-5 bg-white
        ${mobile ? "w-full border-none" : "w-52 min-h-screen border-r border-purple-100"}
      `}
    >
      {/* Navigation Menu */}
      <nav className="flex flex-col gap-2">
        {menu.map((item, index) => (
          <SidebarItem
            key={index}
            icon={item.icon}
            label={item.label}
            path={item.path}
            mobile={mobile}
          />
        ))}
      </nav>
    </aside>
  );
}

function SidebarItem({ icon, label, path }) {
  return (
    <NavLink
      to={path}
      className={({ isActive }) =>
        `flex gap-3 px-3 py-2.5 rounded-xl transition font-medium text-sm ${
          isActive
            ? "bg-purple-100 text-purple-700 shadow-sm"
            : "text-slate-500 hover:bg-purple-50 hover:text-purple-600"
        }`
      }
    >
      <span className="text-purple-400">{icon}</span>
      <span>{label}</span>
    </NavLink>
  );
}
