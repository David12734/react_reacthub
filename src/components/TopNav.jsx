import { Search, Bell, Terminal } from "lucide-react";
import { useLocation, Link } from "react-router-dom";

const pageTitles = {
  "/": "Dashboard",
  "/articles": "Articles",
  "/playground": "Playground",
  "/about": "About",
};

export default function TopNav() {
  const location = useLocation();
  const title = pageTitles[location.pathname] || "ReactHub";

  return (
    <header className="fixed top-0 left-0 md:left-16 right-0 z-40 h-14 flex items-center justify-between px-4 md:px-6 border-b border-white/5 bg-[#0d1117]/80 backdrop-blur-md">
      {/* Mobile: logo + title | Desktop: just title */}
      <div className="flex items-center gap-3">
        <Link
          to="/"
          className="md:hidden w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md"
        >
          <Terminal size={14} className="text-white" />
        </Link>
        <div className="flex items-center gap-2">
          <h1 className="text-white font-bold text-base md:text-lg tracking-tight">
            {title}
          </h1>
          <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-gray-400 font-mono border border-white/10 hidden sm:inline">
            v18.3.0
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-3">
        
        {/* Search — hidden on smallest screens */}
        <div className="hidden sm:flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-gray-400 w-40 md:w-52 cursor-pointer hover:bg-white/8 transition-colors">
          <Search size={13} />
          <span className="flex-1 text-xs md:text-sm">Search...</span>
          <kbd className="text-xs text-gray-600 font-mono hidden md:inline">
            ⌘K
          </kbd>
        </div>

        {/* Search icon only on mobile */}
        <button className="sm:hidden w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 transition-colors text-gray-400">
          <Search size={16} />
        </button>

        {/* Bell */}
        <button className="relative w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 transition-colors text-gray-400">
          <Bell size={16} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full" />
        </button>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold cursor-pointer">
          DJ
        </div>
      </div>
    </header>
  );
}
