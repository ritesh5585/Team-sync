import {
  LayoutDashboard,
  CheckSquare,
  Users,
  MessageSquare,
  Settings,
  Presentation,
  File,

  Building,
} from "lucide-react";

export let employeeNavigations = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/home" },
  { name: "My-Tasks", icon: CheckSquare, path: "/home/task" },
  { name: "Chats", icon: MessageSquare, path: "/home/chat" },
  { name: "Profile", icon: Users, path: "/home/profile" },
  { name: "Attendence", icon: Presentation, path: "/home/attendence" },
  { name: "Settings", icon: Settings, path: "/home/setting" },
];
export let adminNavigations = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/home" },
  { name: "Tasks", icon: CheckSquare, path: "/home/task" },
  { name: "Chats", icon: MessageSquare, path: "/home/chat" },
  { name: "Employee", icon: Users, path: "/home/employee" },
  { name: "Department", icon: Building, path: "/home/department" },
  { name: "Documents", icon: File, path: "/home/document" },
  { name: "Settings", icon: Settings, path: "/home/setting" },
];
