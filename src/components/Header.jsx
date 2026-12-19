import {
  Activity,
  ArrowDownWideNarrow,
  ArrowRight,
  BarChart3,
  CalendarDays,
  Check,
  CheckCheck,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  ClipboardList,
  Clock3,
  CloudSun,
  Coffee,
  Filter,
  Folder,
  GraduationCap,
  Heart,
  Home,
  Laptop,
  Leaf,
  ListTodo,
  LogOut,
  Menu,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Settings,
  SlidersHorizontal,
  Sparkles,
  Sprout,
  StickyNote,
  Trash2,
  X,
} from "lucide-react";

const Header = () => {
  const today = new Date();
  const date = today.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  // functions to be implemented

  const onMenu = () => {};
  const total = 4;
  const completed = 3;
  const user = {};
  const onLogout = () => {};

  return (
    <header className="hero-header">
      <div className="hero-art" />
      <div className="hero-overlay" />
      <button
        className="mobile-menu-button"
        onClick={onMenu}
        aria-label="Open navigation"
      >
        <Menu size={21} />
      </button>
      <div className="hero-content">
        <div className="today-label">
          <span className="sun-dot" /> {date}
        </div>
        <h1>
          Make today a <em>little brighter.</em>
        </h1>
        <p>One thing at a time. You're doing lovely.</p>
        <div className="hero-progress">
          <span className="hero-progress-track">
            <span
              style={{ width: `${total ? (completed / total) * 100 : 0}%` }}
            />
          </span>
          <small>
            {completed} of {total} tasks completed
          </small>
        </div>
      </div>
      <div className="profile-pill">
        <div className="profile-avatar">
          {(user?.name || "G").trim().charAt(0).toUpperCase()}
        </div>
        <div>
          <strong>{user?.name || "Garden Guest"}</strong>
          <span>{user?.email || "Little by little 🌱"}</span>
        </div>
        <button
          className="profile-logout"
          onClick={onLogout}
          aria-label="Sign out"
          title="Sign out"
        >
          <LogOut size={15} />
        </button>
      </div>
    </header>
  );
};

export default Header;
