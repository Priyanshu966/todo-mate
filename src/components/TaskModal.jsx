import { Check, Sprout, X } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { dateOffset } from "../utils/date";
import { PRIORITIES, CATEGORIES, STATUSES } from "../utils/taskConstants";
import { useState } from "react";
import { setEditTask, setModalOpen } from "../features/userSlice";
import {
  addSingleTask,
  updateDemoTask,
  addTask,
  setModalTask,
  updateTask,
} from "../features/tasksSlice";

const TaskModal = () => {
  const { modalTask } = useSelector((store) => store.tasks);
  const { isDemo, editTask } = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const task = modalTask;

  const [form, setForm] = useState(() => ({
    title: task?.title ?? "",
    description: task?.description ?? "",
    priority: task?.priority ?? "MEDIUM",
    category: task?.category ?? "STUDY",
    status: task?.status ?? "PENDING",
    dueDate: task?.dueDate ?? dateOffset(1),
  }));
  const [error, setError] = useState("");
  const change = (key, value) => setForm((old) => ({ ...old, [key]: value }));

  const onClose = () => {
    dispatch(setModalOpen(false));
    dispatch(setEditTask(false));
    dispatch(setModalTask(null));
  };

  function submit(e) {
    e.preventDefault();
    const title = form.title.trim();
    if (!title) {
      setError("Give your task a name before saving.");
      return;
    }
    if (isDemo) {
      if (editTask) {
        dispatch(updateDemoTask({ ...form, id: modalTask.id }));
        dispatch(setEditTask(false));
        dispatch(setModalOpen(false));
        dispatch(setModalTask(null));
        return;
      }
      dispatch(
        addSingleTask({
          ...form,
          id: crypto.randomUUID(),
          createAt: Date.now(),
        }),
      );
      dispatch(setModalOpen(false));
      return;
    } else {
      if (editTask) {
        dispatch(updateTask({ ...form, id: task.id }));
        dispatch(setEditTask(false));
        dispatch(setModalOpen(false));
        dispatch(setModalTask(null));
        return;
      }
      dispatch(addTask({ ...form }));
      dispatch(setModalOpen(false));
    }
  }
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <section
        className="task-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="modal-topline">
          <span className="modal-sprout">
            <Sprout size={19} />
          </span>
          <button className="icon-button" onClick={onClose} aria-label="Close">
            <X size={19} />
          </button>
        </div>
        <h2 id="modal-title">
          {task ? "A little task tune-up" : "Plant a new task"}
        </h2>
        <p className="modal-subtitle">
          Every little step helps your day bloom.
        </p>
        <form onSubmit={(e) => submit(e)} className="task-form">
          <label className="field-label">
            Task title <span>*</span>
            <input
              autoFocus
              value={form.title}
              onChange={(e) => change("title", e.target.value)}
              placeholder="What would you like to get done?"
              maxLength={90}
            />
          </label>
          <label className="field-label">
            A few details
            <textarea
              value={form.description}
              onChange={(e) => change("description", e.target.value)}
              placeholder="Add a note or a tiny reminder..."
              rows={3}
              maxLength={300}
            />
          </label>
          <div className="form-grid">
            <label className="field-label">
              Priority
              <select
                value={form.priority}
                onChange={(e) => change("priority", e.target.value)}
              >
                {PRIORITIES.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </label>
            <label className="field-label">
              Category
              <select
                value={form.category}
                onChange={(e) => change("category", e.target.value)}
              >
                {CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <label className="field-label">
              Deadline
              <input
                type="date"
                value={form.dueDate}
                onChange={(e) => change("dueDate", e.target.value)}
              />
            </label>
            <label className="field-label">
              Status
              <select
                value={form.status}
                onChange={(e) => change("status", e.target.value)}
              >
                {STATUSES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
          </div>
          {error && <p className="form-error">{error}</p>}
          <div className="modal-actions">
            <button
              type="button"
              className="button button-quiet"
              onClick={onClose}
            >
              Cancel
            </button>
            <button type="submit" className="button button-primary">
              <Check size={17} /> Save task
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default TaskModal;
