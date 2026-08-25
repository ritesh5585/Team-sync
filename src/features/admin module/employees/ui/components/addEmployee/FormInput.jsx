const FormInput = ({
  label,
  placeholder,
  type = "text",
  register,
  name,
  errors,
}) => {
  return (
    <div>

      <label className="block mb-2 sm:mb-3 text-xs sm:text-sm font-semibold text-[var(--text-secondary)]">
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        {...register(name, {
          required: `${label} is required`,
        })}
        className="w-full h-12 sm:h-14 md:h-16 rounded-xl sm:rounded-2xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 sm:px-5 text-sm sm:text-base text-[var(--text-primary)] outline-none transition-all"
      />

      {errors?.[name] && (
        <p className="text-red-500 text-xs sm:text-sm mt-1.5 sm:mt-2">
          {errors[name].message}
        </p>
      )}

    </div>
  );
};

export default FormInput;