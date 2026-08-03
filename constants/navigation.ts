import {
  BookOpen,
  Home,
  LogOut,
} from "lucide-react";

export const navigation = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: Home,
  },

  {
    title: "My Books",
    href: "/dashboard/books",
    icon: BookOpen,
  },
];

export const logoutNavigation = {
  title: "Logout",
  icon: LogOut,
};