import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";
import Loading from "../../shared/UI/Loading";

const ProtectedRoutes = () => {
  let { employee, isLoading } = useSelector((state) => state.auth);
  if (isLoading) return <Loading />;

  if (!employee) return <Navigate to={"/login"} />;

  return <Outlet />;
};

export default ProtectedRoutes;
