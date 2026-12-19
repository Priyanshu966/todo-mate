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

const OverviewCard = () => {
  const dateOffset = (offset) => {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + offset);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };
  // array to be changed
  const tasks = [
    {
      id: "demo-1",
      title: "Design login page for the app",
      description: "Finish the welcome screen and responsive sign-in form.",
      priority: "High",
      category: "Work",
      status: "In Progress",
      dueDate: dateOffset(2),
      createdAt: Date.now() - 400000,
    },
    {
      id: "demo-2",
      title: "Prepare presentation slides",
      description: "Collect diagrams and prepare the final class presentation.",
      priority: "Medium",
      category: "Study",
      status: "Pending",
      dueDate: dateOffset(1),
      createdAt: Date.now() - 300000,
    },
    {
      id: "demo-3",
      title: "Study Cache Memory",
      description: "Revise hit ratio, miss penalty and EMAT formulas.",
      priority: "Low",
      category: "Study",
      status: "Completed",
      dueDate: dateOffset(-2),
      createdAt: Date.now() - 200000,
    },
    {
      id: "demo-4",
      title: "Build API endpoints",
      description: "Create task CRUD endpoints and connect the database.",
      priority: "High",
      category: "Work",
      status: "Pending",
      dueDate: dateOffset(3),
      createdAt: Date.now() - 100000,
    },
    {
      id: "demo-5",
      title: "Go for a walk",
      description: "Take a small break and enjoy some fresh air.",
      priority: "Low",
      category: "Personal",
      status: "Pending",
      dueDate: dateOffset(4),
      createdAt: Date.now(),
    },
  ];

  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "Completed").length;
  const progress = total ? Math.round((completed / total) * 100) : 0;
  return (
    <section className="panel overview-panel">
      <div className="panel-heading">
        <div className="heading-icon heading-blue">
          <BarChart3 size={19} />
        </div>
        <div>
          <h3>Your little overview</h3>
          <p>A snapshot of your progress</p>
        </div>
        <span className="panel-menu">
          <MoreHorizontal size={19} />
        </span>
      </div>
      <div className="overview-stats">
        <div className="stat-box stat-total">
          <span className="stat-number">{total}</span>
          <span>Total tasks</span>
        </div>
        <div className="stat-box stat-complete">
          <span className="stat-number">{completed}</span>
          <span>Completed</span>
        </div>
        <div className="stat-box stat-pending">
          <span className="stat-number">
            {tasks.filter((t) => t.status !== "Completed").length}
          </span>
          <span>To do</span>
        </div>
      </div>
      <div className="progress-info">
        <span>Garden progress</span>
        <strong>{progress}%</strong>
      </div>
      <div className="progress-track">
        <span style={{ width: `${progress}%` }} />
      </div>
      <div className="encouragement">
        <span className="encourage-sparkle">✦</span>
        <span>
          {progress === 100 && total
            ? "Everything is blooming. Amazing!"
            : progress >= 50
              ? "Look at you, making progress!"
              : "Every small step counts. Keep going!"}
        </span>
        <span className="encourage-leaf">🌿</span>
      </div>
    </section>
  );
};

export default OverviewCard;
