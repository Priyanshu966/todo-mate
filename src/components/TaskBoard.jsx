import TaskRow from "./TaskRow";
import Filters from "./Filters";
import { Leaf, Sprout } from "lucide-react";

const TaskBoard = ({
  tasks,
  filteredTasks,
  activeTab,
  setActiveTab,
  onToggle,
  onEdit,
  onDelete,
  filters,
  setFilters,
}) => {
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
            className={activeTab === tab.value ? "tab-active" : ""}
            onClick={() => setActiveTab(tab.value)}
          >
            {tab.label}
            <span>{tab.count}</span>
          </button>
        ))}
      </div>
      <Filters {...filters} />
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
