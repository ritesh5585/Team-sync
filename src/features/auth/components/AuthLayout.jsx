import { Link } from "react-router";
import { Eye, LockKeyhole, Mail, UsersRound } from "lucide-react";

const fieldClass =
  "flex h-11 items-center gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] px-3 text-[var(--text-muted)] transition-all duration-200 focus-within:border-purple-500 focus-within:ring-1 focus-within:ring-purple-500/30";

const AuthLayout = ({ activeTab, title, subtitle, children, footer }) => {
  return (
    <main className="w-full flex items-center justify-center px-4 py-8 text-[var(--text-primary)] sm:px-6 transition-colors duration-300">
      <section className="flex min-h-[550px] w-full max-w-[500px] flex-col rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-6 py-8 shadow-[var(--shadow-md)] sm:px-12 sm:py-9 transition-colors duration-300">
        <header className="text-center">
          <div className="flex items-center justify-center gap-2">
            <UsersRound
              className="h-8 w-8 text-purple-600 dark:text-purple-400"
              strokeWidth={1.8}
            />
            <span className="text-[26px] font-bold tracking-tight">
              Team
              <span className="text-purple-600 dark:text-purple-400">Sync</span>
            </span>
          </div>
          <p className="mt-2 text-xs text-[var(--text-muted)] font-medium">
            Collaborate. Coordinate. Complete.
          </p>
        </header>

        <nav
          className="mt-7 grid grid-cols-2 border-b border-[var(--border-color)]"
          aria-label="Authentication"
        >
          <Link
            className={`border-b-2 py-3 text-center text-sm font-semibold transition-colors ${
              activeTab === "login"
                ? "-mb-px border-purple-600 text-purple-600 dark:border-purple-400 dark:text-purple-400"
                : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
            to="/login"
          >
            Login
          </Link>
          <Link
            className={`border-b-2 py-3 text-center text-sm font-semibold transition-colors ${
              activeTab === "register"
                ? "-mb-px border-purple-600 text-purple-600 dark:border-purple-400 dark:text-purple-400"
                : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
            to="/register"
          >
            Register
          </Link>
        </nav>

        <div className="flex flex-1 flex-col">
          <div className="mt-7">
            <h1 className="text-xl font-bold tracking-tight">{title}</h1>
            <p className="mt-1.5 text-xs text-[var(--text-muted)] font-medium">
              {subtitle}
            </p>
          </div>

          <div className="mt-5">{children}</div>

          <div className="pt-8">
            <div className="flex items-center text-xs text-[var(--text-muted)]">
              <span className="h-px flex-1 bg-[var(--border-color)]" />
              <span className="h-px flex-1 bg-[var(--border-color)]" />
            </div>
            {footer}
          </div>
        </div>
      </section>
    </main>
  );
};

export const AuthField = ({
  icon,
  label,
  name,
  type = "text",
  placeholder,
  autoComplete,
  password = false,
  register,
  errors,
}) => (
  <div className="space-y-1.5">
    <label className={fieldClass}>
      <span className="sr-only">{label}</span>
      <span
        aria-hidden="true"
        className="[&>svg]:h-[18px] [&>svg]:w-[18px] text-[var(--text-muted)]"
      >
        {icon}
      </span>
      <input
        className="min-w-0 flex-1 bg-transparent text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] opacity-80"
        name={name}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-label={label}
        {...register(name)}
      />
      {password && (
        <Eye
          aria-hidden="true"
          className="h-[18px] w-[18px] shrink-0 text-[var(--text-muted)]"
        />
      )}
    </label>
    {errors?.[name] && (
      <span className="text-xs text-red-500 block px-1">
        {errors[name]?.message}
      </span>
    )}
  </div>
);

export const emailIcon = <Mail />;
export const passwordIcon = <LockKeyhole />;

export default AuthLayout;
