import { useSelector } from "react-redux";
import { Activity, Heart } from "lucide-react";
import { CATEGORIES } from "../../utils/taskConstants";

function CategoryIcon({ name, size = 15 }) {
  if (name === "Study") return <GraduationCap size={size} />;
  if (name === "Work") return <Laptop size={size} />;
  return <Heart size={size} />;
}

const Analytics = () => {
  const { tasks } = useSelector((store) => store.tasks);

  const done = tasks.filter((t) => t.status === "COMPLETED").length;
  const active = tasks.filter((t) => t.status === "IN_PROGRESS").length;
  const pending = tasks.filter((t) => t.status === "PENDING").length;

  return (
    <section className="panel analytics-view">
      <div className="board-heading">
        <div className="board-title-wrap">
          <span className="board-leaf">
            <Activity size={22} />
          </span>
          <div>
            <h2>Your garden report</h2>
            <p>A little look at how things are going.</p>
          </div>
        </div>
      </div>
      <div className="analytics-grid">
        <div className="analytics-stat">
          <span>All tasks</span>
          <strong>{tasks.length}</strong>
          <small>Everything you've planted</small>
        </div>
        <div className="analytics-stat green-stat">
          <span>Completed</span>
          <strong>{done}</strong>
          <small>Little wins worth celebrating</small>
        </div>
        <div className="analytics-stat peach-stat">
          <span>Still growing</span>
          <strong>{pending + active}</strong>
          <small>Tasks in your garden</small>
        </div>
      </div>
      <div className="analytics-breakdown">
        <h3>Status breakdown</h3>
        {[
          { label: "Completed", value: done, cls: "bar-done" },
          { label: "In progress", value: active, cls: "bar-active" },
          { label: "Pending", value: pending, cls: "bar-pending" },
        ].map((x) => (
          <div className="bar-row" key={x.label}>
            <div>
              <span>{x.label}</span>
              <strong>{x.value}</strong>
            </div>
            <div className="bar-track">
              <span
                className={x.cls}
                style={{
                  width: `${tasks.length ? (x.value / tasks.length) * 100 : 0}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="analytics-breakdown">
        <h3>By category</h3>
        <div className="analytics-categories">
          {CATEGORIES.map((c) => (
            <div key={c}>
              <span className={`category-mini category-${c.toLowerCase()}`}>
                <CategoryIcon name={c} />
                {c}
              </span>
              <strong>{tasks.filter((t) => t.category === c).length}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Analytics;
