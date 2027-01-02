import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { StickyNoteCard } from "../../components";
import { updateDemoTask, updateTask } from "../../features/tasksSlice";
import {
  Activity,
  CheckCircle2,
  ListTodo,
  Plus,
  Sparkles,
  StickyNote,
} from "lucide-react";
import { setModalOpen } from "../../features/userSlice";

const StickyNotes = () => {
  const dispatch = useDispatch();
  const { tasks } = useSelector((store) => store.tasks);
  const { isDemo } = useSelector((store) => store.user);
  const [dragOver, setDragOver] = useState("");

  const columns = [
    {
      status: "PENDING",
      title: "To Do",
      subtitle: "Little steps waiting to bloom",
      icon: ListTodo,
      className: "notes-todo",
    },
    {
      status: "IN PROGRESS",
      title: "In Progress",
      subtitle: "Growing, one step at a time",
      icon: Activity,
      className: "notes-progress",
    },
    {
      status: "COMPLETED",
      title: "Completed",
      subtitle: "Look at all those little wins",
      icon: CheckCircle2,
      className: "notes-done",
    },
  ];

  const onMove = (task, status) => {
    if (task.status === status) return;

    if (isDemo) {
      dispatch(updateDemoTask({ ...task, status: status }));
    } else {
      dispatch(updateTask({ ...task, status: status }));
    }

    // showToast(`Moved to ${status === "Pending" ? "To Do" : status}. 🌱`);
  };

  // Functions to create
  const onCreate = () => {
    dispatch(setModalOpen(true));
  };
  return (
    <section className="sticky-notes-view">
      <div className="sticky-notes-heading">
        <div className="board-title-wrap">
          <span className="board-leaf">
            <StickyNote size={22} />
          </span>
          <div>
            <h2>Your sticky-note garden</h2>
            <p>Drag a note to another column, or use its status menu.</p>
          </div>
        </div>
        <button
          className="button button-primary"
          onClick={() => onCreate("PENDING")}
        >
          <Plus size={17} /> Add a note
        </button>
      </div>
      <div className="sticky-notes-tip">
        <Sparkles size={16} />
        <span>
          Every task is a little note. Move it along as your day unfolds.
        </span>
      </div>
      <div className="sticky-notes-columns">
        {columns.map((column) => {
          const Icon = column.icon;
          const items = tasks
            .filter((task) => task.status === column.status)
            .sort((a, b) =>
              (a.dueDate || "9999").localeCompare(b.dueDate || "9999"),
            );
          return (
            <section
              key={column.status}
              className={`sticky-notes-column ${column.className} ${dragOver === column.status ? "notes-column-over" : ""}`}
              onDragOver={(event) => {
                event.preventDefault();
                event.dataTransfer.dropEffect = "move";
                setDragOver((current) =>
                  current === column.status ? current : column.status,
                );
              }}
              onDragLeave={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget))
                  setDragOver("");
              }}
              onDrop={(event) => {
                event.preventDefault();
                const id = event.dataTransfer.getData("text/plain");
                const task = tasks.find((item) => String(item.id) === id);
                if (task) onMove(task, column.status);
                setDragOver("");
              }}
            >
              <div className="sticky-column-heading">
                <span className="sticky-column-icon">
                  <Icon size={17} />
                </span>
                <div>
                  <h3>{column.title}</h3>
                  <p>{column.subtitle}</p>
                </div>
                <span className="sticky-column-count">{items.length}</span>
              </div>
              <div className="sticky-column-cards">
                {items.length ? (
                  items.map((task, index) => (
                    <StickyNoteCard index={index} task={task} key={task.id} />
                  ))
                ) : (
                  <div className="sticky-empty">
                    <span>🌱</span>
                    <strong>A little space to grow</strong>
                    <small>Drop a note here</small>
                  </div>
                )}
              </div>
              <button
                className="sticky-add-link"
                onClick={() => onCreate(column.status)}
              >
                <Plus size={15} /> Add a task
              </button>
            </section>
          );
        })}
      </div>
      <p className="sticky-notes-footnote">Changes are saved automatically</p>
    </section>
  );
};

export default StickyNotes;
