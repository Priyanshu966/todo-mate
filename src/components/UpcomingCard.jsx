import { ArrowRight, CalendarDays } from "lucide-react";

const UpcomingCard = ({ tasks, onEdit, onNavigate }) => {
  const items = tasks
    .filter((t) => t.status !== "Completed" && t.dueDate)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 2);

  return (
    <section className="panel upcoming-panel">
      <div className="panel-heading compact-heading">
        <div className="heading-icon heading-green">
          <CalendarDays size={18} />
        </div>
        <div>
          <h3>Coming up soon</h3>
          <p>Keep an eye on these little reminders</p>
        </div>
        <button className="text-link" onClick={onNavigate}>
          See all <ArrowRight size={15} />
        </button>
      </div>
      {items.length ? (
        <div className="upcoming-list">
          {items.map((task) => (
            <button
              className="upcoming-item"
              key={task.id}
              onClick={() => onEdit(task)}
            >
              <span className="upcoming-date">
                <strong>{formatDate(task.dueDate, { day: "numeric" })}</strong>
                <small>{formatDate(task.dueDate, { month: "short" })}</small>
              </span>
              <span className="upcoming-task">
                <strong>{task.title}</strong>
                <small>
                  {dueLabel(task.dueDate)} · {task.category}
                </small>
              </span>
              <span
                className={`upcoming-dot upcoming-${task.priority.toLowerCase()}`}
              />
            </button>
          ))}
        </div>
      ) : (
        <div className="empty-upcoming">
          <span>🌼</span>
          <p>No upcoming tasks. Enjoy the sunshine!</p>
        </div>
      )}
    </section>
  );
};

export default UpcomingCard;
