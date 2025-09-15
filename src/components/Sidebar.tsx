import {
  LayoutDashboard,
  Fish,
  Plus,
  BarChart3,
  User,
  Menu,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { useSidebar } from "./useSidebar";

const navItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Farm List", href: "/farms", icon: Fish },
  { name: "Add Farm", href: "/farms/add", icon: Plus },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Profile", href: "/profile", icon: User },
];

export const Sidebar = () => {
  const { collapsed, toggle } = useSidebar();

  return (
    <aside
      className={`bg-blue-600 text-white border-r border-blue-700 shadow-lg transition-all duration-300
        ${collapsed ? "w-16" : "w-60"} fixed md:static h-full z-50`}
    >
      {/* Top section with toggle button */}
      <div className="flex items-center justify-between p-4">
        {!collapsed && (
          <h1 className="text-lg font-bold text-white">AquaFarm</h1>
        )}
        <button onClick={toggle} className="text-white md:hidden">
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2 p-2">
        {navItems.map(({ name, href, icon: Icon }) => (
          <NavLink
            key={name}
            to={href}
            className={({ isActive }) =>
              `flex items-center gap-3 p-2 rounded hover:bg-blue-700 transition ${
                isActive ? "bg-blue-800 font-semibold" : ""
              }`
            }
          >
            <Icon className="w-5 h-5 text-white" />
            {!collapsed && <span>{name}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};
