import React from "react";
import { Outlet } from "react-router";

const DashboardLayout = () => {
  return (
    <div>
      <div className="navbar">home</div>
      <Outlet />
    </div>
  );
};

export default DashboardLayout;
