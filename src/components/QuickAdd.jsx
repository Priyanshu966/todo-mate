import { useState } from "react";

import { Pencil, Plus, SlidersHorizontal } from "lucide-react";

const QuickAdd = () => {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [category, setCategory] = useState("Study");
  const [showMore, setShowMore] = useState(false);
  function submit(e) {
    e.preventDefault();
    if (!title.trim()) {
      onAdvanced();
      return;
    }
    onAdd({
      title: title.trim(),
      priority,
      dueDate: dueDate || dateOffset(1),
      category,
      status: "Pending",
      description: "",
    });
    setTitle("");
    setDueDate("");
    setPriority("Medium");
    setCategory("Study");
    setShowMore(false);
  }

  //Functions to create
  const onAdd = () => {};
  const onAdvanced = () => {};
  return (
    <form
      className={`quick-add ${showMore ? "quick-add-expanded" : ""}`}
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
          onClick={() => setShowMore((v) => !v)}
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
      {showMore && (
        <div className="quick-options">
          <label>
            Priority
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              {PRIORITIES.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </label>
          <label>
            Category
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label>
            Deadline
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </label>
        </div>
      )}
    </form>
  );
};

export default QuickAdd;
