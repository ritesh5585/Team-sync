import React from "react";
import { Outlet } from "react-router";
import ToggleTheme from "../../shared/UI/ToggleTheme";

const AuthLayouts = () => {
  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-primary)] flex flex-col justify-center items-center relative transition-colors duration-300">
      {/* Floating Theme Toggle in the Top Right */}
      <div className="absolute top-6 right-6">
        <ToggleTheme />
      </div>
      
      {/* Auth Content */}
      <div className="w-full flex justify-center items-center">
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayouts;