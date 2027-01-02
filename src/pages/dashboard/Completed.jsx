import { useSelector, useDispatch } from "react-redux";
import { setActiveTab } from "../../features/tasksSlice";
import { useEffect } from "react";

import {
  CategoryCard,
  OverviewCard,
  QuoteCard,
  TaskBoard,
  UpcomingCard,
} from "../../components";

const Completed = () => {
  const dispatch = useDispatch();
  const { tasks, activeTab } = useSelector((store) => store.tasks);

  useEffect(() => {
    dispatch(setActiveTab("Completed"));
  }, []);

  // Functions to create
  const openEdit = () => {};
  return (
    <>
      <div className="dashboard-grid">
        <div className="dashboard-main">
          <TaskBoard />
        </div>
        <div className="dashboard-side">
          <CategoryCard />
          <OverviewCard />
          <QuoteCard />
        </div>
      </div>
      <UpcomingCard
        tasks={tasks}
        onEdit={openEdit}
        onNavigate={() => navigate("upcoming")}
      />
    </>
  );
};

export default Completed;
