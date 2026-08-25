import { updateEmployee } from "../../../api/employeeApis";
import EmployeeActions from "./EmployeeActions";
import StatusBadge from "./StatusBadge";

const EmployeeRow = ({ employee }) => {
  const handleToggleStatus = async () => {
    const nextStatus = employee.status === "inactive" ? "active" : "inactive";
    if (await updateEmployee(employee?._id, { status: nextStatus })) {
      alert("employee status updated");
    }
  };

  return (
    <tr className="hover:bg-[var(--bg-hover)]/40 transition-colors">
      <td className="py-3 sm:py-4 px-3 sm:px-6">
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          <img
            src={employee.avatar || "https://ui-avatars.com/api/?name=" + employee.name}
            alt=""
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover flex-shrink-0"
          />
          <div className="min-w-0">
            <h3 className="font-semibold text-xs sm:text-sm text-[var(--text-primary)] truncate">{employee.name}</h3>
            <p className="text-[11px] sm:text-xs text-[var(--text-secondary)] truncate max-w-[120px] xs:max-w-[160px] sm:max-w-none">
              {employee.email}
            </p>
          </div>
        </div>
      </td>

      <td className="hidden md:table-cell px-4 sm:px-6 text-xs sm:text-sm text-[var(--text-primary)] capitalize">
        {employee.department}
      </td>

      <td className="hidden sm:table-cell px-4 sm:px-6">
        <span className="px-2.5 py-1 rounded-lg bg-[var(--bg-main)] border border-[var(--border-color)] text-[var(--text-primary)] font-medium text-xs">
          {employee.role}
        </span>
      </td>

      <td className="px-2.5 sm:px-6 text-center sm:text-left">
        <StatusBadge status={employee.status} />
      </td>

      <td className="hidden lg:table-cell px-4 sm:px-6 text-xs text-[var(--text-secondary)] whitespace-nowrap">
        {employee.createdAt ? new Date(employee.createdAt).toDateString() : "-"}
      </td>

      <td className="px-2.5 sm:px-6 text-right sm:text-left">
        <div className="flex justify-end sm:justify-start">
          <EmployeeActions
            employee={employee}
            onEdit={() => console.log("Edit", employee)}
            onDelete={() => console.log("Delete", employee)}
            onInactive={handleToggleStatus}
          />
        </div>
      </td>
    </tr>
  );
};

export default EmployeeRow;
