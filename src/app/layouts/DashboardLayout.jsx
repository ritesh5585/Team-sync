import { Outlet } from "react-router";
import ToggleTheme from "../../shared/UI/ToggleTheme";

const DashboardLayout = () => {
  return (
    <div>
      <div className="navbar">
        <span>home</span>
        <ToggleTheme />
      </div>
      <Outlet />
    </div>
  );
};

export default DashboardLayout;
