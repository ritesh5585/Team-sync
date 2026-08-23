import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import { useSelector } from "react-redux";
import DashboardLayout from "../layouts/DashboardLayout";
import AuthLayouts from "../layouts/AuthLayouts";
import Login from "../../features/auth/pages/Login";
import Register from "../../features/auth/pages/Register";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { currentLoggedEmployee } from "../../features/auth/state/auth/authAction";
import PublicRoutes from "../protectedRoutes/PublicRoutes";
import ProtectedRoutes from "../protectedRoutes/ProtectedRoutes";
import Home from "../../features/dashboard/pages/Home";

const AppRouter = () => {
  let dispatch = useDispatch();

  let { mode } = useSelector((state) => state.theme);

  // used to save the user on refresh . user will not logged out after refresh
  useEffect(() => {
    (() => {
      dispatch(currentLoggedEmployee());
    })();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("light", mode === "light");
  }, [mode]);

  let router = createBrowserRouter([
    {
      path: "*",
      element: <DashboardLayout />,
    },
    {
      path: "/",
      element: <PublicRoutes />,
      children: [
        {
          path: "",
          element: <AuthLayouts />,
          children: [
            {
              path: "",
              element: <Navigate to="/login" replace />,
            },
            {
              path: "login",
              element: <Login />,
            },
            {
              path: "register",
              element: <Register />,
            },
          ],
        },
      ],
    },
    {
      path: "/home",
      element: <ProtectedRoutes />,
      children: [
        {
          path: "",
          element: <DashboardLayout />,
          children: [{ path: "", element: <Home /> }],
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};
export default AppRouter;
