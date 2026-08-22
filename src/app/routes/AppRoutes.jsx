import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import DashboardLayout from "../layouts/DashboardLayout";
import AuthLayouts from "../layouts/AuthLayouts";
import Login from "../../features/auth/pages/Login";
import Register from "../../features/auth/pages/Register";
import Home from "../../features/dashboard/pages/Home";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { currentLoggedEmployee } from "../../features/auth/state/auth/authAction";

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
      path: "",
      element: <AuthLayouts />,
      children: [
        { path: "", element: <Navigate to="/login" replace /> },
        { path: "login", element: <Login /> },
        { path: "register", element: <Register /> },
      ],
    },
    {
      path: "/home",
      element: <DashboardLayout />,
      children: [{ path: "", element: <Home /> }],
    },
  ]);
  return <RouterProvider router={router} />;
};
export default AppRouter;
