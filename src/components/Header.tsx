import { Menu } from "lucide-react";
import { useSidebar } from "./useSidebar";

export const Header = () => {
  const { toggle } = useSidebar();

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-border shadow-sm">
      {/* Hamburger for mobile */}
      <button
        onClick={toggle}
        className="md:hidden text-accent"
        aria-label="Toggle sidebar"
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* Search bar */}
      <input
        type="text"
        placeholder="Search farms..."
        className="px-4 py-2 border rounded w-full max-w-md border-border focus:outline-none focus:ring-2 focus:ring-primary"
      />

      {/* Profile */}
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium">Devotha</span>
        <img src="/avatar.png" alt="User" className="w-8 h-8 rounded-full border border-border" />
      </div>
    </header>
  );
};