import { useSelector } from "react-redux";

import {
  CategoryCard,
  OverviewCard,
  QuoteCard,
  TaskBoard,
  UpcomingCard,
} from "../../components";

const MyTasks = () => {
  const { tasks } = useSelector((store) => store.tasks);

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

export default MyTasks;
