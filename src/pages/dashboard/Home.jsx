import { dateOffset } from "../../utils/date";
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

  useEffect(() => {
    if (isDemo) {
      return;
    }
    dispatch(getAllTasks());
  }, []);

  // Functions to create
  const viewTasks = () => {};
  const activeTab = () => {};
  const setActiveTab = () => {};
  const toggleTask = () => {};
  const openEdit = () => {};
  const deleteTask = () => {};
  const search = "";
  const setSearch = () => {};
  const priorityFilter = "";
  const setPriorityFilter = () => {};
  const categoryFilter = "";
  const setCategoryFilter = () => {};
  const sort = "";
  const setSort = () => {};

  return (
    <>
      <div className="dashboard-grid">
        <div className="dashboard-main">
          <TaskBoard
            onToggle={toggleTask}
            onEdit={openEdit}
            onDelete={deleteTask}
          />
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
