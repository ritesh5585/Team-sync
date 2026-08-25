const Button = ({
  children,
  icon,
  variant = "primary",
  handleClick,
  className = "",
}) => {
  const variants = {
    primary:
      "bg-[var(--primary)] text-white hover:bg-purple-700 shadow-sm shadow-purple-600/20 active:scale-[0.98]",
    secondary:
      "bg-[var(--bg-surface)] border border-[var(--border-color)] text-[var(--text-primary)] hover:bg-[var(--bg-hover)] active:scale-[0.98]",
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 text-sm sm:text-base font-semibold transition-all duration-200 ${variants[variant]} ${className}`}
    >
      {icon}
      <span>{children}</span>
    </button>
  );
};

export default Button;
