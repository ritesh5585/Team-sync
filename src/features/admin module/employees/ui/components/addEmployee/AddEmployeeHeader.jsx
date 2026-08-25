const AddEmployeeHeader = () => {
  return (
    <div className="mb-6 sm:mb-8">
      <div className="flex items-center gap-2 text-xs sm:text-sm text-[var(--text-muted)]">
        <span>Team</span>

        <span>›</span>

        <span className="font-semibold text-[var(--text-primary)]">
          Add New Employee
        </span>
      </div>

      <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold mt-2 sm:mt-4 text-[var(--text-primary)]">
        Add Employee
      </h1>

      <p className="mt-1.5 sm:mt-3 text-sm sm:text-base md:text-lg lg:text-xl text-[var(--text-secondary)]">
        Configure the new team member's workspace profile and permissions.
      </p>
    </div>
  );
};

export default AddEmployeeHeader;
