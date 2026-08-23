import React from "react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router";
import {
  adminNavigations,
  employeeNavigations,
} from "../../../../shared/UI/constants/Navigations";
import { Plus } from "lucide-react";

const Aside = () => {
  let { employee } = useSelector((state) => state.auth);
  let menuItems =
    employee?.role === "admin" ? adminNavigations : employeeNavigations;

  return (
    <aside className="w-[260px] bg-[var(--bg-surface)] border-r border-[var(--border-color)] flex flex-col h-screen transition-colors duration-300">
      {/* Brand Header */}
      <div className="p-6 border-b border-[var(--border-color)]">
        <span className="text-[26px] font-bold tracking-tight">
          Team
          <span className="text-purple-600 dark:text-purple-400">Sync</span>
        </span>
        <p className="text-xs text-[var(--text-muted)] mt-1 font-medium">
          Enterprise Workspace
        </p>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              end
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? "bg-purple-600/10 text-purple-600 dark:text-purple-400 border-l-2 border-purple-600 pl-[14px]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
                }`
              }
            >
              <Icon
                size={18}
                className="transition-transform duration-200 group-hover:scale-110"
              />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Button */}
      <div className="p-4 border-t border-[var(--border-color)]">
        <button
          type="button"
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-sm font-semibold transition-all duration-200 shadow-md shadow-purple-600/10 hover:shadow-purple-600/20 active:scale-[0.98]"
        >
          <Plus size={16} />
          <span>New Task</span>
        </button>
      </div>
    </aside>
  );
};

export default Aside;
