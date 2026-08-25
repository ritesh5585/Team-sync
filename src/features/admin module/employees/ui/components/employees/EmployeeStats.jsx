import { Users, BriefcaseBusiness, Activity, UserPlus } from "lucide-react";
import StatCard from "../StatCard";

const EmployeeStats = ({ employees = [] }) => {
  const activeCount = employees.filter((e) => e.status === "active").length;
  const stats = [
    { title: "Total Employees", value: employees.length, icon: <Users size={18} />, badge: "+2.4%" },
    { title: "Active Now", value: activeCount, icon: <Activity size={18} />, badge: "82%" },
    { title: "Recently Updated", value: "12", icon: <BriefcaseBusiness size={18} />, badge: "+12" },
    { title: "New This Month", value: "4", icon: <UserPlus size={18} />, badge: "+4" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 mt-3 sm:mt-6">
      {stats.map((s) => (
        <StatCard key={s.title} {...s} />
      ))}
    </div>
  );
};

export default EmployeeStats;
