import { LayoutDashboard, Fish, Plus, BarChart3, User, Menu } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useSidebar } from "./useSidebar.js";

const navItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Farm List", href: "/farms", icon: Fish },
  { name: "Add Farm", href: "/farms/add", icon: Plus },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
];

export const Sidebar = () => {
  const { collapsed, toggle } = useSidebar();

  return (
    <aside
      className={`bg-blue-600 text-white border-r border-blue-700 shadow-lg transition-all duration-300 flex flex-col
        ${collapsed ? "w-16" : "w-60"} fixed md:static h-full z-50`}
    >
      <div className="flex items-center justify-between p-4 h-16">
        {!collapsed && <h1 className="text-lg font-bold text-white">AquaFarm</h1>}
        <button onClick={toggle} className="text-white">
          <Menu className="w-5 h-5" />
        </button>
      </div>
      <nav className="flex flex-col gap-2 p-2 flex-grow">
        {navItems.map(({ name, href, icon: Icon }) => (
          <NavLink
            key={name}
            to={href}
            end={href === "/farms"}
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


