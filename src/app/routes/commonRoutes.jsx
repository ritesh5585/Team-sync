import Chat from "../../features/chats/ui/pages/Chat.jsx";
import Home from "../../features/dashboard/pages/Home.jsx";
import Setting from "../../features/settings/ui/pages/Setting.jsx";

 export let commonRoutes = [
  {
    path: "",
    element: <Home />,
  },
  {
    path: "chat",
    element: <Chat />,
  },
  {
    path: "setting",
    element: <Setting />,
  },
]; 