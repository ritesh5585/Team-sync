import { Search, ChevronDown, SlidersHorizontal } from "lucide-react";

const SELECT_CONFIGS = [
  {
    key: "department",
    placeholder: "All Departments",
    options: [
      { label: "Developer", value: "developer" },
      { label: "Administrative", value: "administrative" },
      { label: "Security", value: "security" },
      { label: "Management", value: "management" },
    ],
  },
  {
    key: "role",
    placeholder: "All Roles",
    options: [
      { label: "Admin", value: "admin" },
      { label: "Employee", value: "employee" },
    ],
  },
  {
    key: "status",
    placeholder: "All Status",
    options: [
      { label: "Active", value: "active" },
      { label: "Inactive", value: "inactive" },
    ],
  },
];

const SearchFilterBar = ({ filters = {}, handleSearchFilters }) => (
  <div className="p-3 sm:p-5 border-b border-[var(--border-color)]">
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 sm:gap-4">
      <div className="relative w-full lg:max-w-[340px]">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
        <input
          type="text"
          placeholder="Search employees..."
          value={filters?.search || ""}
          onChange={(e) => handleSearchFilters("search", e.target.value)}
          className="w-full h-10 sm:h-11 rounded-xl bg-[var(--bg-main)] border border-[var(--border-color)] pl-10 pr-3 outline-none text-xs sm:text-sm text-[var(--text-primary)] focus:border-purple-500 transition-colors"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 lg:flex lg:items-center gap-2 sm:gap-3 w-full lg:w-auto">
        {SELECT_CONFIGS.map(({ key, placeholder, options }) => (
          <div key={key} className="relative w-full lg:w-auto">
            <select
              value={filters?.[key] || ""}
              onChange={(e) => handleSearchFilters(key, e.target.value)}
              className="appearance-none px-3.5 pr-9 h-10 sm:h-11 rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] text-[var(--text-primary)] w-full lg:min-w-[150px] outline-none text-xs sm:text-sm cursor-pointer focus:border-purple-500 transition-colors capitalize"
            >
              <option value="">{placeholder}</option>
              {options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--text-muted)]" />
          </div>
        ))}

        <button
          type="button"
          className="hidden lg:flex items-center justify-center w-11 h-11 rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
          title="Filter Settings"
        >
          <SlidersHorizontal size={16} />
        </button>
      </div>
    </div>
  </div>
);

export default SearchFilterBar;
