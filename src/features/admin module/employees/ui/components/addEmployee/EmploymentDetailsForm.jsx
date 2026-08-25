import { BriefcaseBusiness } from "lucide-react";

const EmploymentDetailsForm = ({
  register,
  errors,
}) => {
  return (
    <div className="bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 mt-6 sm:mt-8">

      {/* TITLE */}
      <div className="flex items-center gap-3 sm:gap-4 pb-4 sm:pb-6 border-b border-[var(--border-color)]">

        <BriefcaseBusiness
          size={24}
          className="text-[var(--primary)] sm:w-7 sm:h-7 flex-shrink-0"
        />

        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[var(--text-primary)]">
          Employment Details
        </h2>

      </div>

      {/* FORM */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-6 sm:mt-8">

        {/* DEPARTMENT */}
        <div>

          <label className="block mb-2 sm:mb-3 text-xs sm:text-sm font-semibold text-[var(--text-secondary)]">
            Department
          </label>

          <select
            {...register("department")}
            className="w-full h-12 sm:h-14 md:h-16 rounded-xl sm:rounded-2xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 sm:px-5 text-sm sm:text-base outline-none text-[var(--text-primary)] transition-all"
          >
            <option value="">
              Select Department
            </option>

            <option value="developer">
              Developer
            </option>

            <option value="administrative">
              Administrative
            </option>

            <option value="security">
              Security
            </option>

            <option value="management">
              Management
            </option>

          </select>

        </div>

        {/* ROLE */}
        <div>

          <label className="block mb-2 sm:mb-3 text-xs sm:text-sm font-semibold text-[var(--text-secondary)]">
            Role
          </label>

          <select
            {...register("role")}
            className="w-full h-12 sm:h-14 md:h-16 rounded-xl sm:rounded-2xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 sm:px-5 text-sm sm:text-base outline-none text-[var(--text-primary)] transition-all"
          >
            <option value="">
              Select Role
            </option>

            <option value="admin">
              Admin
            </option>

            <option value="employee">
              Employee
            </option>

          </select>

        </div>

        {/* JOINING DATE */}
        <div>

          <label className="block mb-2 sm:mb-3 text-xs sm:text-sm font-semibold text-[var(--text-secondary)]">
            Joining Date
          </label>

          <input
            type="date"
            {...register("joiningDate")}
            className="w-full h-12 sm:h-14 md:h-16 rounded-xl sm:rounded-2xl border border-[var(--border-color)] bg-[var(--bg-main)] px-4 sm:px-5 text-sm sm:text-base outline-none text-[var(--text-primary)] transition-all"
          />

        </div>

        {/* STATUS */}
        <div>

          <label className="block mb-2 sm:mb-4 text-xs sm:text-sm font-semibold text-[var(--text-secondary)]">
            Status
          </label>

          <div className="flex items-center gap-4 sm:gap-8 flex-wrap pt-1 sm:pt-2">

            <label className="flex items-center gap-2 sm:gap-3 cursor-pointer text-sm sm:text-base text-[var(--text-primary)]">

              <input
                type="radio"
                value="active"
                {...register("status")}
                className="w-4 h-4 sm:w-5 sm:h-5 accent-[var(--primary)]"
              />

              Active

            </label>

            <label className="flex items-center gap-2 sm:gap-3 cursor-pointer text-sm sm:text-base text-[var(--text-primary)]">

              <input
                type="radio"
                value="inactive"
                {...register("status")}
                className="w-4 h-4 sm:w-5 sm:h-5 accent-[var(--primary)]"
              />

              Inactive

            </label>

          </div>

        </div>

      </div>
    </div>
  );
};

export default EmploymentDetailsForm;