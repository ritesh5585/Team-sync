import { Outlet } from "react-router";
import Aside from "../../features/dashboard/pages/components/Aside";
import TopNav from "../../features/dashboard/pages/components/TopNav";

const DashboardLayout = () => {
  return (
    <div className="h-screen grid grid-cols-[260px_1fr] overflow-hidden bg-[var(--bg-main)] text-[var(--text-primary)]">
      <Aside />
      <div className="flex flex-col h-screen overflow-hidden">
        <TopNav />
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
