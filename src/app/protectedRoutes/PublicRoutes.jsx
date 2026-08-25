import { OutdentIcon } from "lucide-react";
import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";
import Loading from "../../shared/UI/Loading";

const PublicRoutes = () => {
  const { employee, isLoading } = useSelector((state) => state.auth);

  if (isLoading) return <Loading />;
  if (employee) return <Navigate to={"/home"} />;
  return <Outlet />;
};

export default PublicRoutes;
