import React, { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Search, Bell, Grid, Menu, User, Settings, LogOut, Sun, Moon } from "lucide-react";
import { toggleTheme } from "../../../../shared/state/themeSlice";
import ToggleTheme from "../../../../shared/UI/ToggleTheme";

const TopNav = () => {
  const dispatch = useDispatch();
  const { employee } = useSelector((state) => state.auth);
  const mode = useSelector((state) => state.theme?.mode);
  const [profileOpen, setProfileOpen] = useState(false);
  const dropdownRef = useRef(null);

  const displayName = employee?.name || "Devendra";
  const initials = displayName.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();

  useEffect(() => {
    const handleClick = (e) => dropdownRef.current && !dropdownRef.current.contains(e.target) && setProfileOpen(false);
    const handleKey = (e) => e.key === "Escape" && setProfileOpen(false);
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <header className="sticky top-0 z-30 h-[64px] sm:h-[72px] bg-[var(--bg-surface)]/95 backdrop-blur-md border-b border-[var(--border-color)] flex items-center justify-between px-3 sm:px-6 gap-2 sm:gap-4 transition-colors">
      {/* Left: Hamburger & Search */}
      <div className="flex items-center gap-1 flex-1 min-w-0">
        <button
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent("toggle-sidebar"))}
          className="lg:hidden p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] rounded-xl transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center flex-shrink-0 active:scale-95"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>

        <div className="relative flex-1 min-w-0 max-w-full lg:max-w-md">
          <Search size={14} className="absolute left-2 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
          <input
            type="text"
            placeholder="Search workspace..."
            className="w-full pl-8 sm:pl-9 pr-3 py-1.5 sm:py-2 text-xs sm:text-sm bg-[var(--bg-main)] text-[var(--text-primary)] border border-[var(--border-color)] rounded-xl focus:outline-none focus:border-purple-500 transition-colors"
          />
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-1.5 sm:gap-3 flex-shrink-0">
        <button
          type="button"
          className="hidden sm:flex relative p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] rounded-xl transition-colors min-w-[38px] min-h-[38px] items-center justify-center"
          aria-label="Notifications"
        >
          <Bell size={17} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-purple-500 rounded-full border border-[var(--bg-surface)]" />
        </button>

        <button
          type="button"
          className="hidden sm:flex p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] rounded-xl transition-colors min-w-[38px] min-h-[38px] items-center justify-center"
          aria-label="Apps Grid"
        >
          <Grid size={17} />
        </button>

        <div className="hidden sm:flex items-center">
          <ToggleTheme />
        </div>

        <div className="h-5 w-[1px] bg-[var(--border-color)] hidden sm:block" />

        {/* Profile Avatar & Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setProfileOpen((p) => !p)}
            className="flex items-center rounded-full p-0.5 focus:outline-none active:scale-95 transition-transform"
            aria-label="Profile menu"
          >
            <div className="relative select-none">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-xs sm:text-sm shadow-md shadow-purple-600/10 border border-purple-500/20">
                {initials}
              </div>
              <span className="absolute bottom-0 right-0 w-2 h-2 sm:w-2.5 sm:h-2.5 bg-emerald-500 rounded-full border-2 border-[var(--bg-surface)]" />
            </div>
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-11 w-56 sm:w-60 max-w-[calc(100vw-24px)] rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-2xl p-2 z-50">
              <div className="px-3 py-2.5 border-b border-[var(--border-color)] mb-1 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
                  {initials}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-xs text-[var(--text-primary)] truncate">{displayName}</p>
                  <p className="text-[10px] text-[var(--text-muted)] truncate capitalize">{employee?.role || "Admin"}</p>
                </div>
              </div>

              {/* Mobile Only: Notifications, Apps & Theme */}
              <div className="sm:hidden border-b border-[var(--border-color)] pb-1 mb-1 space-y-0.5">
                <button
                  type="button"
                  onClick={() => setProfileOpen(false)}
                  className="w-full h-9 px-2.5 rounded-xl flex items-center justify-between hover:bg-[var(--bg-hover)] text-xs font-medium text-[var(--text-primary)]"
                >
                  <div className="flex items-center gap-2.5">
                    <Bell size={15} className="text-purple-600 dark:text-purple-400" />
                    <span>Notifications</span>
                  </div>
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                </button>

                <button
                  type="button"
                  onClick={() => setProfileOpen(false)}
                  className="w-full h-9 px-2.5 rounded-xl flex items-center gap-2.5 hover:bg-[var(--bg-hover)] text-xs font-medium text-[var(--text-primary)]"
                >
                  <Grid size={15} className="text-purple-600 dark:text-purple-400" />
                  <span>Apps & Tools</span>
                </button>

                <button
                  type="button"
                  onClick={() => dispatch(toggleTheme())}
                  className="w-full h-9 px-2.5 rounded-xl flex items-center justify-between hover:bg-[var(--bg-hover)] text-xs font-medium text-[var(--text-primary)]"
                >
                  <div className="flex items-center gap-2.5">
                    {mode === "light" ? <Moon size={15} className="text-purple-600" /> : <Sun size={15} className="text-purple-400" />}
                    <span>Appearance</span>
                  </div>
                  <span className="text-[10px] text-[var(--text-muted)] px-1.5 py-0.5 rounded bg-[var(--bg-main)] border border-[var(--border-color)] capitalize">
                    {mode === "light" ? "Light" : "Dark"}
                  </span>
                </button>
              </div>

              {/* Links */}
              <div className="space-y-0.5">
                <button
                  type="button"
                  onClick={() => setProfileOpen(false)}
                  className="w-full h-8.5 px-2.5 rounded-xl flex items-center gap-2.5 hover:bg-[var(--bg-hover)] text-xs font-medium text-[var(--text-primary)]"
                >
                  <User size={14} className="text-[var(--text-muted)]" />
                  <span>View Profile</span>
                </button>
                <button
                  type="button"
                  onClick={() => setProfileOpen(false)}
                  className="w-full h-8.5 px-2.5 rounded-xl flex items-center gap-2.5 hover:bg-[var(--bg-hover)] text-xs font-medium text-[var(--text-primary)]"
                >
                  <Settings size={14} className="text-[var(--text-muted)]" />
                  <span>Account Settings</span>
                </button>
                <div className="border-t border-[var(--border-color)] my-1" />
                <button
                  type="button"
                  onClick={() => setProfileOpen(false)}
                  className="w-full h-8.5 px-2.5 rounded-xl flex items-center gap-2.5 hover:bg-red-500/10 text-red-500 text-xs font-medium"
                >
                  <LogOut size={14} />
                  <span>Log Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default TopNav;