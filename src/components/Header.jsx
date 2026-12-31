import { LogOut, Menu } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../features/userSlice";
import { removeTasks } from "../features/tasksSlice";

const Header = () => {
  const { user } = useSelector((store) => store.user);
  const { tasks } = useSelector((store) => store.tasks);
  const dispatch = useDispatch();

  const today = new Date();
  const date = today.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  // functions to be implemented

  const onMenu = () => {};
  const total = tasks.length;
  const completed = tasks.filter((task) => task.status === "COMPLETED").length;
  const onLogout = () => {
    dispatch(logoutUser());
    dispatch(removeTasks());
  };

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
          onClick={() => onLogout()}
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
