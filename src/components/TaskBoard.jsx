import TaskRow from "./TaskRow";
import Filters from "./Filters";
import { Leaf, Sprout } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { PRIORITIES } from "../utils/taskConstants";
import { useMemo } from "react";
import { setActiveTab } from "../features/tasksSlice";

const TaskBoard = ({ onToggle, onEdit, onDelete }) => {
  const dispatch = useDispatch();

  const { tasks, activeTab, search, priorityFilter, categoryFilter, sort } =
    useSelector((store) => store.tasks);
  const { activeView } = useSelector((store) => store.user);

  const tabs = [
    { value: "All", label: "All tasks", count: tasks.length },
    {
      value: "Pending",
      label: "To do",
      count: tasks.filter((t) => t.status === "Pending").length,
    },
    {
      value: "In Progress",
      label: "In progress",
      count: tasks.filter((t) => t.status === "In Progress").length,
    },
    {
      value: "Completed",
      label: "Done",
      count: tasks.filter((t) => t.status === "Completed").length,
    },
  ];

  const filteredTasks = useMemo(() => {
    let result = [...tasks];
    if (activeView === "UPCOMING") {
      result = result.filter(
        (task) => task.status.toUpperCase() !== "COMPLETED",
      );
    }

    if (activeView === "COMPLETED" || activeTab === "COMPLETED") {
      result = result.filter(
        (task) => task.status.toUpperCase() === "COMPLETED",
      );
    } else if (activeView !== "UPCOMING" && activeTab != "ALL") {
      result = result.filter((task) => task.status.toUpperCase() === activeTab);
    }

    if (priorityFilter !== "ALL") {
      result = result.filter(
        (task) => task.priority.toUpperCase() === priorityFilter,
      );
    }

    if (categoryFilter !== "ALL") {
      result = result.filter(
        (task) => task.category.toUpperCase() === categoryFilter,
      );
    }

    const q = search.trim().toLowerCase();
    if (q)
      result = result.filter((t) =>
        `${t.title} ${t.description} ${t.category}`.toLowerCase().includes(q),
      );
    if (sort === "date")
      result.sort((a, b) =>
        (a.dueDate || "9999").localeCompare(b.dueDate || "9999"),
      );
    if (sort === "priority")
      result.sort(
        (a, b) =>
          PRIORITIES.indexOf(a.priority) - PRIORITIES.indexOf(b.priority),
      );
    if (sort === "newest") result.sort((a, b) => b.createdAt - a.createdAt);
    if (sort === "alphabetical")
      result.sort((a, b) => a.title.localeCompare(b.title));
    return result;
  }, [
    tasks,
    activeView,
    activeTab,
    priorityFilter,
    categoryFilter,
    search,
    sort,
  ]);

  return (
    <section className="panel task-board">
      <div className="board-heading">
        <div className="board-title-wrap">
          <span className="board-leaf">
            <Leaf size={22} />
          </span>
          <div>
            <h2>My little task list</h2>
            <p>Make room for what matters today.</p>
          </div>
        </div>
        <span className="task-count-badge">
          {filteredTasks.length} {filteredTasks.length === 1 ? "task" : "tasks"}
        </span>
      </div>
      <div className="task-tabs" role="tablist" aria-label="Task status filter">
        {tabs.map((tab) => (
          <button
            role="tab"
            aria-selected={activeTab === tab.value}
            key={tab.value}
            className={
              activeTab === tab.value.toUpperCase() ? "tab-active" : ""
            }
            onClick={() => dispatch(setActiveTab(tab.value))}
          >
            {tab.label}
            <span>{tab.count}</span>
          </button>
        ))}
      </div>
      <Filters />
      <div className="task-list">
        {filteredTasks.length ? (
          filteredTasks.map((task) => (
            <TaskRow
              key={task.id}
              task={task}
              onToggle={onToggle}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        ) : (
          <div className="empty-state">
            <div className="empty-illustration">
              <Sprout size={31} />
            </div>
            <h3>Nothing growing here yet</h3>
            <p>Try another filter, or plant a brand new task.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default TaskBoard;
