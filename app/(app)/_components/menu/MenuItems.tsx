import {
  BookOpen,
  ChartNoAxesColumn,
  Settings,
  ListTodo,
  Store,
} from "lucide-react";

const MenuItems = [
  {
    locale: "tasks",
    path: "/tasks?dueDate=today",
    icon: <ListTodo />,
  },
  {
    locale: "stories",
    path: "/stories",
    icon: <BookOpen />,
  },
  {
    locale: "performance",
    path: "/performance",
    icon: <ChartNoAxesColumn />,
  },
  {
    locale: "store",
    path: "/store",
    icon: <Store />,
  },
  {
    locale: "settings",
    path: "/settings",
    icon: <Settings />,
  },
];

export default MenuItems;
