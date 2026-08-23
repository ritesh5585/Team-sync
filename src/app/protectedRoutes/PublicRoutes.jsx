import { OutdentIcon } from "lucide-react";
import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";

const PublicRoutes = () => {

    const { user } = useSelector((state) => state.auth);
    const {employee, isLoading} = useSelector((state) => state.auth);
    
    if (user) {
    return <Navigate to="/home" replace />;
  }
  if(isLoading) return <h1>Loading...</h1>
  if(employee) return <Navigate to={"/"}/>
  return <Outlet />;
};

export default PublicRoutes;
