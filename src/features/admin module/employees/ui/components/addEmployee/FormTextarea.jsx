const FormTextarea = ({
  label,
  placeholder,
  register,
  name,
}) => {
  return (
    <div>

      <label className="block mb-2 sm:mb-3 text-xs sm:text-sm font-semibold text-[var(--text-secondary)]">
        {label}
      </label>

      <textarea
        rows={4}
        placeholder={placeholder}
        {...register(name)}
        className="w-full rounded-xl sm:rounded-2xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 sm:px-5 py-3 sm:py-4 text-sm sm:text-base text-[var(--text-primary)] outline-none resize-none transition-all"
      />

    </div>
  );
};

export default FormTextarea;