import { UserPlus } from "lucide-react";

const FormActions = () => {
  return (
    <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3 sm:gap-5 mt-6 sm:mt-10">

      <button
        type="button"
        className="px-6 sm:px-8 h-12 sm:h-14 md:h-16 rounded-xl sm:rounded-2xl border border-[var(--border-color)] text-sm sm:text-base font-medium flex items-center justify-center hover:bg-[var(--bg-hover)] transition-all"
      >
        Cancel
      </button>

      <button
        type="submit"
        className="px-6 sm:px-8 h-12 sm:h-14 md:h-16 rounded-xl sm:rounded-2xl bg-[var(--primary)] text-white flex items-center justify-center gap-2 sm:gap-3 text-sm sm:text-base font-medium hover:opacity-90 transition-all"
      >
        <UserPlus size={18} className="sm:w-5 sm:h-5" />

        Create Employee
      </button>

    </div>
  );
};

export default FormActions;