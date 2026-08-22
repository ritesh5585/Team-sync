import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import DashboardLayout from "../layouts/DashboardLayout";
import AuthLayouts from "../layouts/AuthLayouts";
import Login from "../../features/auth/pages/Login";
import Register from "../../features/auth/pages/Register";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { currentLoggedEmployee } from "../../features/auth/state/auth/authAction";
import PublicRoutes from "../protectedRoutes/PublicRoutes";
import ProtectedRoutes from "../protectedRoutes/ProtectedRoutes";

const AppRouter = () => {
  let dispatch = useDispatch();

  // used to save the user on refresh . user will not logged out after refresh
  useEffect(() => {
    (() => {
      dispatch(currentLoggedEmployee());
    })();
  }, []);

  let router = createBrowserRouter([
    {
      path: "/",
      element: <PublicRoutes />,
      children: [
        { path: "", element: <AuthLayouts /> },
        { path: "login", element: <Login /> },
        { path: "register", element: <Register /> },
      ],
    },
    {
      path: "/home",
      element: <ProtectedRoutes />,
      children: [{ path: "", element: <DashboardLayout /> }],
    },
  ]);
  return <RouterProvider router={router} />;
};
export default AppRouter;
