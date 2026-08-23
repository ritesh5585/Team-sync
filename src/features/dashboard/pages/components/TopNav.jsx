import React from "react";
import { useSelector } from "react-redux";
import { Search, Bell, Grid, User } from "lucide-react";
import ToggleTheme from "../../../../shared/UI/ToggleTheme";

const TopNav = () => {
  const { employee } = useSelector((state) => state.auth);

  // Get initials or first name
  const displayName = employee?.name || "Devendra";
  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="h-[73px] bg-[var(--bg-surface)] border-b border-[var(--border-color)] flex items-center justify-between px-8 transition-colors duration-300">
      {/* Left: Search bar */}
      <div className="relative w-96">
        <Search
          size={16}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none"
        />
        <input
          type="text"
          placeholder="Search workspace..."
          className="w-full pl-10 pr-4 py-2 text-sm bg-[var(--bg-main)] text-[var(--text-primary)] border border-[var(--border-color)] rounded-xl focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all duration-200"
        />
      </div>

      {/* Right: Actions, Badges, Avatar & Theme Toggle */}
      <div className="flex items-center gap-5">
        {/* Notifications */}
        <button
          type="button"
          className="relative p-2.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] rounded-xl transition-all duration-200"
          aria-label="Notifications"
        >
          <Bell size={18} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-purple-500 rounded-full border border-[var(--bg-surface)]"></span>
        </button>

        {/* Workspace identifier tag */}
        {/* <div className="flex items-center gap-1 px-3 py-1.5 bg-purple-600/10 text-purple-600 dark:text-purple-400 rounded-lg text-xs font-semibold select-none border border-purple-500/10">
          <span className="opacity-70">._\</span>
          <span>TS</span>
        </div> */}

        {/* Apps Grid */}
        <button
          type="button"
          className="p-2.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] rounded-xl transition-all duration-200"
          aria-label="Apps Grid"
        >
          <Grid size={18} />
        </button>

        {/* Theme Toggle Wrapper */}
        <div className="flex items-center">
          <ToggleTheme />
        </div>

        <div className="h-6 w-[1px] bg-[var(--border-color)]"></div>

        {/* Profile Avatar */}
        <div className="flex items-center gap-3 pl-1 select-none">
          <div className="relative group cursor-pointer">
            <div className="w-9 h-9 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-sm shadow-md shadow-purple-600/10 border border-purple-500/20 group-hover:scale-105 transition-transform duration-200">
              {initials}
            </div>
            {/* Status dot */}
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-[var(--bg-surface)]"></span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopNav;