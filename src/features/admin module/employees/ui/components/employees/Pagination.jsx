import { ChevronLeft, ChevronRight } from "lucide-react";

const Pagination = ({ pagination, onPageChange }) => {
  const { page = 1, totalPages = 1, total = 0, limit = 10 } = pagination || {};
  const start = total > 0 ? (page - 1) * limit + 1 : 0;
  const end = Math.min(page * limit, total);

  const pages = [];
  if (totalPages <= 5) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    if (page > 3) pages.push("...");
    for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) pages.push(i);
    if (page < totalPages - 2) pages.push("...");
    if (totalPages > 1) pages.push(totalPages);
  }

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-3.5 sm:px-6 py-3.5 sm:py-4 border-t border-[var(--border-color)] bg-[var(--bg-surface)]">
      <div className="text-xs text-[var(--text-secondary)] text-center sm:text-left">
        Showing <span className="font-semibold text-[var(--text-primary)]">{start}</span> to{" "}
        <span className="font-semibold text-[var(--text-primary)]">{end}</span> of{" "}
        <span className="font-semibold text-[var(--text-primary)]">{total}</span> employees
      </div>

      <div className="flex items-center gap-1 sm:gap-1.5 flex-nowrap overflow-x-auto max-w-full py-0.5">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="w-8 h-8 rounded-lg flex items-center justify-center border border-[var(--border-color)] text-[var(--text-primary)] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[var(--bg-hover)] transition-all flex-shrink-0"
          aria-label="Previous page"
        >
          <ChevronLeft size={15} />
        </button>

        {pages.map((p, idx) =>
          p === "..." ? (
            <span key={`dots-${idx}`} className="w-5 h-8 flex items-center justify-center text-xs text-[var(--text-muted)] flex-shrink-0">
              ...
            </span>
          ) : (
            <button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              className={`w-8 h-8 rounded-lg text-xs font-semibold flex items-center justify-center flex-shrink-0 transition-all ${
                page === p
                  ? "bg-purple-600 text-white shadow-sm"
                  : "border border-[var(--border-color)] hover:bg-[var(--bg-hover)] text-[var(--text-primary)]"
              }`}
            >
              {p}
            </button>
          )
        )}

        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="w-8 h-8 rounded-lg flex items-center justify-center border border-[var(--border-color)] text-[var(--text-primary)] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[var(--bg-hover)] transition-all flex-shrink-0"
          aria-label="Next page"
        >
          <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
