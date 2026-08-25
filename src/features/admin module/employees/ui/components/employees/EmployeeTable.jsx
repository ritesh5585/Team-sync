import EmployeeRow from "./EmployeeRow";

const HEADERS = [
  { label: "Name", className: "px-3 sm:px-6" },
  { label: "Department", className: "hidden md:table-cell px-4 sm:px-6" },
  { label: "Role", className: "hidden sm:table-cell px-4 sm:px-6" },
  { label: "Status", className: "px-2.5 sm:px-6 text-center sm:text-left" },
  { label: "Joined Date", className: "hidden lg:table-cell px-4 sm:px-6" },
  { label: "Actions", className: "px-2.5 sm:px-6 text-right sm:text-left" },
];

const EmployeeTable = ({ employees = [] }) => (
  <div className="overflow-x-auto">
    <table className="w-full text-left">
      <thead className="bg-[var(--bg-main)]">
        <tr>
          {HEADERS.map(({ label, className }) => (
            <th key={label} className={`py-3 sm:py-4 text-xs font-semibold text-[var(--text-secondary)] ${className}`}>
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-[var(--border-color)]">
        {employees.map((employee) => (
          <EmployeeRow key={employee._id} employee={employee} />
        ))}
      </tbody>
    </table>
  </div>
);

export default EmployeeTable;