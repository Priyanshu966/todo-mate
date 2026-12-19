import { CATEGORIES } from "../utils/taskConstants";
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

function CategoryIcon({ name, size = 15 }) {
  if (name === "Study") return <GraduationCap size={size} />;
  if (name === "Work") return <Laptop size={size} />;
  return <Heart size={size} />;
}

const CategoryCard = () => {
  const dateOffset = (offset) => {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + offset);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };
  // Array to be changed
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

  // Functions to create
  const onChoose = () => {};
  const activeCategory = "Personal";
  // over

  const all = CATEGORIES.map((category) => ({
    category,
    count: tasks.filter((t) => t.category === category).length,
  }));
  return (
    <section className="panel category-panel">
      <div className="panel-heading compact-heading">
        <div className="heading-icon heading-peach">
          <Folder size={18} />
        </div>
        <div>
          <h3>Task corners</h3>
          <p>Find things by category</p>
        </div>
      </div>
      <div className="category-list">
        {all.map(({ category, count }) => (
          <button
            key={category}
            onClick={() =>
              onChoose(activeCategory === category ? "All" : category)
            }
            className={`category-card category-card-${category.toLowerCase()} ${activeCategory === category ? "category-selected" : ""}`}
          >
            <span className="category-card-icon">
              <CategoryIcon name={category} size={17} />
            </span>
            <span className="category-card-name">{category}</span>
            <span className="category-card-count">{count}</span>
          </button>
        ))}
      </div>
    </section>
  );
};

export default CategoryCard;
