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

const Sidebar = () => {
  const mobileOpen = false;
  const active = "home";
  const links = [
    { id: "home", label: "Home", icon: Home },
    { id: "tasks", label: "My Tasks", icon: ListTodo },
    { id: "notes", label: "Sticky Notes", icon: StickyNote },
    { id: "upcoming", label: "Upcoming", icon: CalendarDays },
    { id: "completed", label: "Completed", icon: CheckCircle2 },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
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
          {links.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={`nav-link ${active === id ? "nav-active" : ""}`}
            >
              <Icon size={19} strokeWidth={2} />
              <span>{label}</span>
              {id === "tasks" && <span className="nav-count"> </span>}
            </button>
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
          <button
            className={`nav-link ${active === "settings" ? "nav-active" : ""}`}
          >
            <Settings size={19} />
            <span>Settings</span>
          </button>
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
