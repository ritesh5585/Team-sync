// ============================================
// CREATE A NEW COMPONENT
// components/employees/EmployeeActions.jsx
// ============================================

import { useEffect, useRef, useState } from "react";

import { MoreVertical, Pencil, Trash2, UserX } from "lucide-react";

const EmployeeActions = ({ onEdit, onDelete, onInactive, employee }) => {
  const [open, setOpen] = useState(false);

  const dropdownRef = useRef();

  // CLOSE ON OUTSIDE CLICK
  useEffect(() => {
    const handler = (e) => {
      if (!dropdownRef.current?.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);

    return () => {
      document.removeEventListener("mousedown", handler);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      {/* BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl hover:bg-[var(--bg-hover)] flex items-center justify-center transition-all"
      >
        <MoreVertical size={18} className="text-[var(--text-muted)] sm:w-5 sm:h-5" />
      </button>

      {/* DROPDOWN */}
      {open && (
        <div className="absolute right-0 top-11 sm:top-12 w-48 sm:w-52 rounded-xl sm:rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-xl p-1.5 sm:p-2 z-50">
          {/* UPDATE */}
          <button
            onClick={() => {
              onEdit?.();
              setOpen(false);
            }}
            className="w-full h-10 sm:h-12 px-3 sm:px-4 rounded-lg sm:rounded-xl flex items-center gap-2.5 sm:gap-3 hover:bg-[var(--bg-hover)] transition-all text-xs sm:text-sm text-[var(--text-primary)]"
          >
            <Pencil size={16} className="sm:w-[18px] sm:h-[18px]" />
            Update Employee
          </button>

          {employee?.status === "active" ? (
            <button
              onClick={() => {
                onInactive?.();
                setOpen(false);
              }}
              className="w-full h-10 sm:h-12 px-3 sm:px-4 rounded-lg sm:rounded-xl flex items-center gap-2.5 sm:gap-3 hover:bg-[var(--bg-hover)] transition-all text-xs sm:text-sm text-orange-500"
            >
              <UserX size={16} className="sm:w-[18px] sm:h-[18px]" />
              Mark Inactive
            </button>
          ) : (
            <button
              onClick={() => {
                onInactive?.();
                setOpen(false);
              }}
              className="w-full h-10 sm:h-12 px-3 sm:px-4 rounded-lg sm:rounded-xl flex items-center gap-2.5 sm:gap-3 hover:bg-[var(--bg-hover)] transition-all text-xs sm:text-sm text-orange-500"
            >
              <UserX size={16} className="sm:w-[18px] sm:h-[18px]" />
              Mark Active
            </button>
          )}

          {/* DELETE */}
          <button
            onClick={() => {
              onDelete?.();
              setOpen(false);
            }}
            className="w-full h-10 sm:h-12 px-3 sm:px-4 rounded-lg sm:rounded-xl flex items-center gap-2.5 sm:gap-3 hover:bg-red-50 hover:dark:bg-red-950/20 transition-all text-xs sm:text-sm text-red-500"
          >
            <Trash2 size={16} className="sm:w-[18px] sm:h-[18px]" />
            Delete Employee
          </button>
        </div>
      )}
    </div>
  );
};

export default EmployeeActions;
