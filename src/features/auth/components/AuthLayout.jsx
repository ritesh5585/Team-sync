import { Link } from "react-router";
import { Eye, LockKeyhole, Mail, UsersRound } from "lucide-react";

const fieldClass =
  "flex h-11 items-center gap-3 rounded-md border border-[#2b313b] bg-[#12161c] px-3 text-[#9aa3b1] transition-colors focus-within:border-[#3b82d0] focus-within:ring-1 focus-within:ring-[#3b82d0]/30";

const AuthLayout = ({ activeTab, title, subtitle, children, footer }) => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0b0e12] px-4 py-8 text-[#f2f4f7] sm:px-6">
      <section className="flex min-h-[550px] w-full max-w-[550px] flex-col rounded-xl border border-[#252b33] bg-[#14181d] px-6 py-8 shadow-[0_18px_40px_rgba(0,0,0,0.2)] sm:px-14 sm:py-9">
        <header className="text-center">
          <div className="flex items-center justify-center gap-2">
            <UsersRound className="h-8 w-8 text-[#347bd0]" strokeWidth={1.8} />
            <span className="text-[26px] font-semibold tracking-[-0.8px]">
              Team<span className="text-[#347bd0]">Sync</span>
            </span>
          </div>
          <p className="mt-2 text-sm text-[#929ba7]">
            Collaborate. Coordinate. Complete.
          </p>
        </header>

        <nav
          className="mt-7 grid grid-cols-2 border-b border-[#303640]"
          aria-label="Authentication"
        >
          <Link
            className={`border-b-2 py-3 text-center text-sm font-medium transition-colors ${activeTab === "login" ? "-mb-px border-[#3b82d0] text-[#5b9de4]" : "border-transparent text-[#a2a9b3] hover:text-white"}`}
            to="/login"
          >
            Login
          </Link>
          <Link
            className={`border-b-2 py-3 text-center text-sm font-medium transition-colors ${activeTab === "register" ? "-mb-px border-[#3b82d0] text-[#5b9de4]" : "border-transparent text-[#a2a9b3] hover:text-white"}`}
            to="/register"
          >
            Register
          </Link>
        </nav>

        <div className="flex flex-1 flex-col">
          <div className="mt-7">
            <h1 className="text-[21px] font-semibold tracking-[-0.3px]">
              {title}
            </h1>
            <p className="mt-1.5 text-[13px] text-[#929ba7]">{subtitle}</p>
          </div>

          <div className="mt-5">{children}</div>

          <div className=" pt-12">
            <div className="flex items-center text-xs text-[#8c95a1]">
              <span className="h-px flex-1 bg-[#2b3139]" />
              <span className="h-px flex-1 bg-[#2b3139]" />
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
}) => (
  <label className={fieldClass}>
    <span className="sr-only">{label}</span>
    <span aria-hidden="true" className="[&>svg]:h-[18px] [&>svg]:w-[18px]">
      {icon}
    </span>
    <input
      className="min-w-0 flex-1 bg-transparent text-sm text-[#f4f6f8] outline-none placeholder:text-[#858e9b]"
      name={name}
      type={type}
      placeholder={placeholder}
      autoComplete={autoComplete}
      aria-label={label}
      {...register(name)}
    />
    {password && (
      <Eye aria-hidden="true" className="h-[18px] w-[18px] shrink-0" />
    )}
  </label>
);

export const emailIcon = <Mail />;
export const passwordIcon = <LockKeyhole />;

export default AuthLayout;
