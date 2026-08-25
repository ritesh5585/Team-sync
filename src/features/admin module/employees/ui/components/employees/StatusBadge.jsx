const StatusBadge = ({ status }) => {
    const isActive = status === "active";
    return (
      <div
        className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors
        ${
          isActive
            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
            : "bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20"
        }`}
      >
        <div className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-emerald-500" : "bg-red-500"}`} />
  
        {isActive ? "Active" : "Inactive"}
      </div>
    );
  };
  
  export default StatusBadge;