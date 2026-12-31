import { formatDate } from "../utils/date";
import { useSelector, useDispatch } from "react-redux";
import { updateDemoTask } from "../features/tasksSlice";

import {
  CalendarDays,
  Check,
  GraduationCap,
  Heart,
  Laptop,
  Pencil,
  Trash2,
} from "lucide-react";

function PriorityPill({ priority }) {
  return (
    <span className={`priority-pill priority-${priority.toLowerCase()}`}>
      <span className="priority-dot" />
      {priority}
    </span>
  );
}

function CategoryIcon({ name, size = 15 }) {
  if (name === "Study") return <GraduationCap size={size} />;
  if (name === "Work") return <Laptop size={size} />;
  return <Heart size={size} />;
}

const TaskRow = ({ task }) => {
  const dispatch = useDispatch();

  // fUNCTIONS TO CREATE
  const onToggle = () => {
    const newTask = {
      ...task,
      status: task.status === "COMPLETED" ? "PENDING" : "COMPLETED",
    };

    dispatch(updateDemoTask(newTask));
  };
  const onEdit = () => {};
  const onDelete = () => {};
  return (
    <article
      className={`task-row ${task.status === "COMPLETED" ? "task-done" : ""}`}
    >
      <button
        className={`task-check ${task.status === "COMPLETED" ? "checked" : ""}`}
        onClick={() => onToggle()}
        aria-label={
          task.status === "COMPLETED" ? "Mark as pending" : "Mark as completed"
        }
      >
        {task.status === "COMPLETED" && <Check size={15} strokeWidth={3} />}
      </button>
      <div className="task-copy">
        <button className="task-title" onClick={() => onEdit(task)}>
          {task.title}
        </button>
        {task.description && (
          <span className="task-description">{task.description}</span>
        )}
        <div className="task-mobile-meta">
          <span
            className={`category-mini category-${task.category.toLowerCase()}`}
          >
            <CategoryIcon name={task.category} size={12} /> {task.category}
          </span>
          <PriorityPill priority={task.priority} />
        </div>
      </div>
      <div className="task-category">
        <span
          className={`category-mini category-${task.category.toLowerCase()}`}
        >
          <CategoryIcon name={task.category} size={13} /> {task.category}
        </span>
      </div>
      <div className="task-priority">
        <PriorityPill priority={task.priority} />
      </div>
      <div className="task-due">
        <CalendarDays size={15} />
        <span>{formatDate(task.dueDate)}</span>
      </div>
      <div className="task-actions">
        <button
          className="icon-button edit-button"
          onClick={() => onEdit(task)}
          aria-label={`Edit ${task.title}`}
          title="Edit task"
        >
          <Pencil size={16} />
        </button>
        <button
          className="icon-button delete-button"
          onClick={() => onDelete(task)}
          aria-label={`Delete ${task.title}`}
          title="Delete task"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </article>
  );
};

export default TaskRow;
