import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";

const RoleBaseRoute = ({ allowedRoles }) => {
  const { employee } = useSelector((state) => state.auth);

  if (!allowedRoles.includes(employee?.role)) {
    return <Navigate to={"/unauthorised"} />;
  }

  return <Outlet />;
};
export default RoleBaseRoute;
