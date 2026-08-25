import { ChevronDown } from "lucide-react";

const FormSelect = ({
  label,
  options,
}) => {
  return (
    <div>

      <label className="block mb-2 sm:mb-3 text-xs sm:text-sm font-semibold text-[var(--text-secondary)]">
        {label}
      </label>

      <div className="relative">

        <select
          className="appearance-none w-full h-12 sm:h-14 md:h-16 rounded-xl sm:rounded-2xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 sm:px-5 pr-10 sm:pr-12 outline-none text-sm sm:text-base text-[var(--text-primary)] transition-all"
        >
          {options.map((option, index) => (
            <option key={index}>
              {option}
            </option>
          ))}
        </select>

        <ChevronDown
          size={18}
          className="absolute right-4 sm:right-5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none sm:w-5 sm:h-5"
        />

      </div>

    </div>
  );
};

export default FormSelect;