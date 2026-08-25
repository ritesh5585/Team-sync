const StatCard = ({ title, value, icon, badge }) => (
  <div className="bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-2xl p-2.5 sm:p-5 transition-all hover:border-purple-500/30">
    <div className="flex items-center justify-between gap-1.5">
      <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 flex items-center justify-center flex-shrink-0">
        {icon}
      </div>
      {badge && (
        <span className="text-[10px] sm:text-xs font-semibold text-[var(--text-muted)] px-1.5 py-0.5 rounded bg-[var(--bg-main)] border border-[var(--border-color)]">
          {badge}
        </span>
      )}
    </div>
    <div className="mt-2.5 sm:mt-4">
      <p className="text-[11px] sm:text-xs text-[var(--text-secondary)] font-medium truncate">{title}</p>
      <h2 className="text-xl sm:text-3xl font-bold mt-0.5 text-[var(--text-primary)] tracking-tight">{value}</h2>
    </div>
  </div>
);

export default StatCard;