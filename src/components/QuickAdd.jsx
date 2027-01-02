import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Pencil, Plus, SlidersHorizontal } from "lucide-react";
import { setModalOpen } from "../features/userSlice";
import { addSingleTask, addTask } from "../features/tasksSlice";
import { dateOffset } from "../utils/date";

const QuickAdd = () => {
  const { isDemo, modalOpen } = useSelector((store) => store.user);

  const dispatch = useDispatch();

  // State
  const [title, setTitle] = useState("");

  function submit(e) {
    e.preventDefault();
    if (!title.trim()) {
      onAdvanced();
      return;
    }

    if (isDemo) {
      dispatch(
        addSingleTask({
          id: crypto.randomUUID(),
          title: title,
          priority: "MEDIUM",
          dueDate: dateOffset(1),
          category: "STUDY",
          status: "PENDING",
          description: "",
          createdAt: Date.now(),
        }),
      );
    } else {
      dispatch(
        addTask({
          title: title,
          priority: "MEDIUM",
          dueDate: dateOffset(1),
          category: "STUDY",
          status: "PENDING",
          description: "",
        }),
      );
    }

    setTitle("");
  }

  //Functions to create
  const onAdd = () => {};
  const onAdvanced = () => {};
  return (
    <form
      className={`quick-add ${modalOpen ? "quick-add-expanded" : ""}`}
      onSubmit={submit}
    >
      <div className="quick-main">
        <span className="quick-pen">
          <Pencil size={19} />
        </span>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a new task to your garden..."
          aria-label="New task title"
          maxLength={90}
        />
        <button
          type="button"
          className="quick-more"
          onClick={() => dispatch(setModalOpen(true))}
          title="More task options"
        >
          <SlidersHorizontal size={18} />
          <span>Options</span>
        </button>
        <button className="button button-primary quick-submit" type="submit">
          <Plus size={18} />
          <span>Add task</span>
        </button>
      </div>
    </form>
  );
};

export default QuickAdd;
