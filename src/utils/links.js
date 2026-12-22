import {
  BarChart3,
  CalendarDays,
  CheckCircle2,
  Home,
  ListTodo,
  StickyNote,
} from "lucide-react";

export const links = [
  { id: "home", label: "Home", icon: Home, path: "/" },
  { id: "tasks", label: "My Tasks", icon: ListTodo, path: "my-tasks" },
  {
    id: "notes",
    label: "Sticky Notes",
    icon: StickyNote,
    path: "sticky-notes",
  },
  { id: "upcoming", label: "Upcoming", icon: CalendarDays, path: "upcoming" },
  {
    id: "completed",
    label: "Completed",
    icon: CheckCircle2,
    path: "completed",
  },
  { id: "analytics", label: "Analytics", icon: BarChart3, path: "analytics" },
];
