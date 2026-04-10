import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Terminal,
  User,
  Settings,
} from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, path: "/", label: "Dashboard" },
  { icon: FileText, path: "/articles", label: "Articles" },
  { icon: Terminal, path: "/playground", label: "Play" },
  { icon: User, path: "/about", label: "About" },
];

export default function SideFooter() {
  const location = useLocation();

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 bottom-0 w-16 z-50 flex-col items-center py-4 bg-[#0d1117] border-r border-white/5">
        <Link
          to="/"
          className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-8 shadow-lg shadow-blue-500/20"
        >
          <Terminal size={16} className="text-white" />
        </Link>

        <nav className="flex flex-col gap-2 flex-1">
          {navItems.map(({ icon: Icon, path }) => {
            const isActive = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                  isActive
                    ? "bg-indigo-600/30 text-indigo-400 ring-1 ring-indigo-500/40"
                    : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
                }`}
              >
                <Icon size={18} />
              </Link>
            );
          })}
        </nav>

        <button className="w-10 h-10 rounded-xl flex items-center justify-center text-gray-600 hover:text-gray-400 hover:bg-white/5 transition-all">
          <Settings size={18} />
        </button>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0d1117]/95 backdrop-blur-md border-t border-white/5 flex items-center justify-around px-2 pb-safe pt-2">
        {navItems.map(({ icon: Icon, path, label }) => {
          const isActive = location.pathname === path;
          return (
            <Link
              key={path}
              to={path}
              className={`flex flex-col items-center gap-1 px-4 py-1.5 rounded-xl transition-all ${
                isActive
                  ? "text-indigo-400"
                  : "text-gray-600 hover:text-gray-400"
              }`}
            >
              <Icon size={20} />
              <span className="text-[10px] font-medium">{label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
