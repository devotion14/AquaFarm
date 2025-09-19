import { Menu, LogOut, Monitor, Globe, ChevronRight, ChevronDown } from "lucide-react";
import { useSidebar } from "./useSidebar.js";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const Header = () => {
  const { toggle } = useSidebar();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="flex items-left justify-between px-6 py-2 bg-white border-b border-border shadow-sm">
      <button onClick={toggle} className="md:hidden text-accent" aria-label="Toggle sidebar">
        <Menu className="w-6 h-6" />
      </button>
      <input
        type="text"
        placeholder="Search farms..."
        className="px-4 py-2 border rounded w-full max-w-md border-border focus:outline-none focus:ring-2 focus:ring-primary"
      />
      <div className="relative">
        <button onClick={() => setOpen((v) => !v)} className="flex items-center gap-2">
          <img src="/avatar.png" alt="User" className="w-8 h-8 rounded-full border border-border" />
          <ChevronDown className="w-4 h-4 text-accent" />
        </button>
        {open && (
          <div className="absolute right-0 mt-2 w-72 bg-white border border-gray-200 rounded-xl shadow-lg py-3 z-50">
            <div className="px-4 pb-3 flex gap-3">
              <img src="/avatar.png" alt="User" className="w-10 h-10 rounded-full border border-border" />
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate">Devotha</p>
                <p className="text-xs text-gray-500 truncate">devotha@example.com</p>
                <p className="text-xs text-gray-500 truncate">+255 904 6470</p>
              </div>
            </div>
            <div className="px-4 pb-2">
              <button onClick={() => { setOpen(false); navigate('/profile?edit=1'); }} className="px-3 py-1 text-xs bg-blue-600 text-white rounded">
                Edit Profile
              </button>
            </div>
            <div className="my-2 border-t" />
            <button className="w-full flex items-center justify-between px-4 py-3 text-sm hover:bg-gray-100">
              <span className="flex items-center gap-3"><Monitor className="w-4 h-4" /> Desktop view</span>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </button>
            <button className="w-full flex items-center justify-between px-4 py-3 text-sm hover:bg-gray-100">
              <span className="flex items-center gap-3"><Globe className="w-4 h-4" /> Language</span>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </button>
            <div className="my-2 border-t" />
            <button className="w-full flex items-center justify-between px-4 py-3 text-sm hover:bg-gray-100 text-red-600">
              <span className="flex items-center gap-3"><LogOut className="w-4 h-4" /> Log Out</span>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
};


