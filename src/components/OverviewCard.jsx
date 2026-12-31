import { BarChart3, MoreHorizontal } from "lucide-react";
import { useSelector } from "react-redux";

const OverviewCard = () => {
  const { tasks } = useSelector((store) => store.tasks);

  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "COMPLETED").length;
  const progress = total ? Math.round((completed / total) * 100) : 0;
  return (
    <section className="panel overview-panel">
      <div className="panel-heading">
        <div className="heading-icon heading-blue">
          <BarChart3 size={19} />
        </div>
        <div>
          <h3>Your little overview</h3>
          <p>A snapshot of your progress</p>
        </div>
        <span className="panel-menu">
          <MoreHorizontal size={19} />
        </span>
      </div>
      <div className="overview-stats">
        <div className="stat-box stat-total">
          <span className="stat-number">{total}</span>
          <span>Total tasks</span>
        </div>
        <div className="stat-box stat-complete">
          <span className="stat-number">{completed}</span>
          <span>Completed</span>
        </div>
        <div className="stat-box stat-pending">
          <span className="stat-number">
            {tasks.filter((t) => t.status !== "COMPLETED").length}
          </span>
          <span>To do</span>
        </div>
      </div>
      <div className="progress-info">
        <span>Garden progress</span>
        <strong>{progress}%</strong>
      </div>
      <div className="progress-track">
        <span style={{ width: `${progress}%` }} />
      </div>
      <div className="encouragement">
        <span className="encourage-sparkle">✦</span>
        <span>
          {progress === 100 && total
            ? "Everything is blooming. Amazing!"
            : progress >= 50
              ? "Look at you, making progress!"
              : "Every small step counts. Keep going!"}
        </span>
        <span className="encourage-leaf">🌿</span>
      </div>
    </section>
  );
};

export default OverviewCard;
