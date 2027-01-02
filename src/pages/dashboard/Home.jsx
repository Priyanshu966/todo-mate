import { useDispatch, useSelector } from "react-redux";
import { getAllTasks } from "../../features/tasksSlice";
import { useEffect } from "react";

import {
  CategoryCard,
  OverviewCard,
  QuoteCard,
  TaskBoard,
  UpcomingCard,
} from "../../components";

const Home = () => {
  const dispatch = useDispatch();
  const { tasks } = useSelector((store) => store.tasks);
  const { isDemo } = useSelector((store) => store.user);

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

export default Home;
