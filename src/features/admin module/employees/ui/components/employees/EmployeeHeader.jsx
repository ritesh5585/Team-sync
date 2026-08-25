import { Download, UserPlus } from "lucide-react";
import Button from "../Button";
import { useNavigate } from "react-router";

const EmployeeHeader = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-6">
      <div>
        <h1 className="text-xl sm:text-3xl lg:text-4xl font-bold text-[var(--text-primary)] tracking-tight">
          Employee Directory
        </h1>
        <p className="mt-1 text-xs sm:text-base text-[var(--text-secondary)]">
          Manage your organization's workforce and roles.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
        <Button variant="secondary" icon={<Download size={16} />} className="w-full sm:w-auto">
          Export
        </Button>
        <Button handleClick={() => navigate("/home/add-employee")} icon={<UserPlus size={16} />} className="w-full sm:w-auto">
          Add Employee
        </Button>
      </div>
    </div>
  );
};

export default EmployeeHeader;
