import {
  CalendarDays,
  ChevronDown,
  GraduationCap,
  Heart,
  Laptop,
  Pencil,
  Trash2,
} from "lucide-react";
import { STATUSES } from "../utils/taskConstants";
import { formatDate } from "../utils/date";
import { useDispatch, useSelector } from "react-redux";
import { setEditTask, setModalOpen } from "../features/userSlice";
import {
  setModalTask,
  deleteDemoTask,
  deleteTask,
  updateDemoTask,
  updateTask,
} from "../features/tasksSlice";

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

const StickyNoteCard = ({ index, task }) => {
  const dispatch = useDispatch();
  const { isDemo } = useSelector((store) => store.user);
  const tone = ["note-butter", "note-sage", "note-sky", "note-rose"][index % 4];

  // Functions to create
  const onEdit = () => {
    dispatch(setEditTask(true));
    dispatch(setModalTask(task));
    dispatch(setModalOpen(true));
  };
  const onDelete = () => {
    if (!window.confirm(`Delete “${task.title}”?`)) return;
    if (isDemo) {
      dispatch(deleteDemoTask(task));
    } else {
      dispatch(deleteTask(task.id));
    }
  };
  const onMove = (task, status) => {
    if (task.status === status) return;

    const updatedTask = {
      ...task,
      status: status,
    };

    if (isDemo) {
      dispatch(updateDemoTask(updatedTask));
    } else {
      dispatch(updateTask(updatedTask));
    }
    // showToast(`Moved to ${status === "Pending" ? "To Do" : status}. 🌱`);
  };

  return (
    <article
      className={`sticky-note-card ${tone}`}
      draggable
      onDragStart={(event) => {
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/plain", task.id);
      }}
      aria-label={`${task.title}, ${task.status}`}
    >
      <span className="sticky-note-pin" aria-hidden="true" />
      <div className="sticky-note-topline">
        <PriorityPill priority={task.priority} />
        <div className="sticky-note-actions">
          <button
            className="icon-button"
            onClick={() => onEdit(task)}
            aria-label={`Edit ${task.title}`}
            title="Edit note"
          >
            <Pencil size={15} />
          </button>
          <button
            className="icon-button delete-button"
            onClick={() => onDelete(task)}
            aria-label={`Delete ${task.title}`}
            title="Delete note"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
      <button className="sticky-note-title" onClick={() => onEdit(task)}>
        {task.title}
      </button>
      {task.description && (
        <p className="sticky-note-description">{task.description}</p>
      )}
      <div className="sticky-note-meta">
        <span
          className={`category-mini category-${task.category.toLowerCase()}`}
        >
          <CategoryIcon name={task.category} size={12} /> {task.category}
        </span>
        <span className="sticky-note-date">
          <CalendarDays size={12} />{" "}
          {formatDate(task.dueDate, { month: "short", day: "numeric" })}
        </span>
      </div>
      <label className="sticky-note-move">
        Move to
        <select
          aria-label={`Move ${task.title}`}
          value={task.status}
          onChange={(event) => onMove(task, event.target.value)}
        >
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {status === "PENDING" ? "To Do" : status}
            </option>
          ))}
        </select>
        <ChevronDown size={13} />
      </label>
    </article>
  );
};

export default StickyNoteCard;
