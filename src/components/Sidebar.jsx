import {
  BarChart3,
  CalendarDays,
  CheckCircle2,
  CloudSun,
  Home,
  ListTodo,
  Settings,
  Sparkles,
  Sprout,
  StickyNote,
} from "lucide-react";
import { Link, NavLink } from "react-router";

const Sidebar = () => {
  const mobileOpen = false;
  const active = "home";
  const links = [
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

  return (
    <>
      {mobileOpen && (
        <button className="mobile-scrim" aria-label="Close menu" />
      )}
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand-block">
          <div className="brand-mark">
            <Sprout size={24} strokeWidth={2.3} />
          </div>
          <div className="brand-name">
            TodoMate<span>your task garden</span>
          </div>
        </div>
        <div className="sidebar-caption">WORKSPACE</div>
        <nav className="sidebar-nav" aria-label="Main navigation">
          {links.map(({ id, label, icon: Icon, path }) => (
            <NavLink
              key={id}
              to={path}
              className={({ isActive }) =>
                isActive ? "nav-link nav-active" : "nav-link"
              }
            >
              <Icon size={19} strokeWidth={2} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <CloudSun size={20} />
            <p>
              Take it one task
              <br />
              at a time.
            </p>
            <Sparkles className="note-sparkle" size={16} />
          </div>
          <NavLink
            to="settings"
            className={({ isActive }) =>
              isActive ? "nav-link nav-active" : "nav-link"
            }
          >
            <Settings size={19} />
            <span>Settings</span>
          </NavLink>
          <div className="sidebar-art" />
          <div className="sidebar-footer">
            <span className="tiny-leaf">✿</span> made for calmer days
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
