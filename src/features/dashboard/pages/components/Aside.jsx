import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router";
import {
  adminNavigations,
  employeeNavigations,
} from "../../../../shared/UI/constants/Navigations";
import { Plus, X } from "lucide-react";

const Aside = () => {
  const { employee } = useSelector((state) => state.auth);
  const [isOpen, setIsOpen] = useState(false);
  const menuItems =
    employee?.role === "admin" ? adminNavigations : employeeNavigations;

  useEffect(() => {
    const handleToggle = () => setIsOpen((prev) => !prev);
    const handleClose = () => setIsOpen(false);
    const handleKeyDown = (e) => e.key === "Escape" && setIsOpen(false);

    window.addEventListener("toggle-sidebar", handleToggle);
    window.addEventListener("close-sidebar", handleClose);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("toggle-sidebar", handleToggle);
      window.removeEventListener("close-sidebar", handleClose);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const renderNav = (isMobile = false) => (
    <>
      <div className="p-5 sm:p-6 border-b border-[var(--border-color)] flex items-center justify-between">
        <div>
          <span className="text-2xl font-bold tracking-tight">
            Team<span className="text-purple-600 dark:text-purple-400">Sync</span>
          </span>
          <p className="text-xs text-[var(--text-muted)] mt-0.5 font-medium">
            Enterprise Workspace
          </p>
        </div>
        {isMobile && (
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-xl text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        )}
      </div>

      <nav className="flex-1 px-3.5 py-5 space-y-1 overflow-y-auto">
        {menuItems.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={name}
            to={path}
            end
            onClick={() => isMobile && setIsOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all group ${
                isActive
                  ? "bg-purple-600/10 text-purple-600 dark:text-purple-400 border-l-2 border-purple-600 pl-3 font-semibold"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
              }`
            }
          >
            <Icon size={18} className="transition-transform group-hover:scale-110" />
            <span>{name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-[var(--border-color)]">
        <button
          type="button"
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-sm font-semibold transition-all shadow-md shadow-purple-600/10 active:scale-98"
        >
          <Plus size={16} />
          <span>New Task</span>
        </button>
      </div>
    </>
  );

  return (
    <>
      <style>{`
        @media (max-width: 1023px) {
          .grid.grid-cols-\\[260px_1fr\\] { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* Desktop */}
      <aside className="hidden lg:flex w-[260px] bg-[var(--bg-surface)] border-r border-[var(--border-color)] flex-col h-screen transition-colors duration-300">
        {renderNav(false)}
      </aside>

      {/* Mobile Backdrop & Drawer */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
      />
      <aside
        className={`fixed top-0 bottom-0 left-0 w-[270px] max-w-[80vw] bg-[var(--bg-surface)] z-50 flex flex-col shadow-2xl lg:hidden transition-transform duration-300 border-r border-[var(--border-color)] ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {renderNav(true)}
      </aside>
    </>
  );
};

export default Aside;
