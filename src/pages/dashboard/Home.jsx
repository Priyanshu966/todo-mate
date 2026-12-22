import { dateOffset } from "../../utils/date";

import {
  CategoryCard,
  OverviewCard,
  QuoteCard,
  TaskBoard,
  UpcomingCard,
} from "../../components";

const Home = () => {
  // Array to be changed
  const tasks = [
    {
      id: "demo-1",
      title: "Design login page for the app",
      description: "Finish the welcome screen and responsive sign-in form.",
      priority: "High",
      category: "Work",
      status: "In Progress",
      dueDate: dateOffset(2),
      createdAt: Date.now() - 400000,
    },
    {
      id: "demo-2",
      title: "Prepare presentation slides",
      description: "Collect diagrams and prepare the final class presentation.",
      priority: "Medium",
      category: "Study",
      status: "Pending",
      dueDate: dateOffset(1),
      createdAt: Date.now() - 300000,
    },
    {
      id: "demo-3",
      title: "Study Cache Memory",
      description: "Revise hit ratio, miss penalty and EMAT formulas.",
      priority: "Low",
      category: "Study",
      status: "Completed",
      dueDate: dateOffset(-2),
      createdAt: Date.now() - 200000,
    },
    {
      id: "demo-4",
      title: "Build API endpoints",
      description: "Create task CRUD endpoints and connect the database.",
      priority: "High",
      category: "Work",
      status: "Pending",
      dueDate: dateOffset(3),
      createdAt: Date.now() - 100000,
    },
    {
      id: "demo-5",
      title: "Go for a walk",
      description: "Take a small break and enjoy some fresh air.",
      priority: "Low",
      category: "Personal",
      status: "Pending",
      dueDate: dateOffset(4),
      createdAt: Date.now(),
    },
  ];
  // Array to be changed
  const filteredTasks = [
    {
      id: "demo-1",
      title: "Design login page for the app",
      description: "Finish the welcome screen and responsive sign-in form.",
      priority: "High",
      category: "Work",
      status: "In Progress",
      dueDate: dateOffset(2),
      createdAt: Date.now() - 400000,
    },
    {
      id: "demo-2",
      title: "Prepare presentation slides",
      description: "Collect diagrams and prepare the final class presentation.",
      priority: "Medium",
      category: "Study",
      status: "Pending",
      dueDate: dateOffset(1),
      createdAt: Date.now() - 300000,
    },
    {
      id: "demo-3",
      title: "Study Cache Memory",
      description: "Revise hit ratio, miss penalty and EMAT formulas.",
      priority: "Low",
      category: "Study",
      status: "Completed",
      dueDate: dateOffset(-2),
      createdAt: Date.now() - 200000,
    },
    {
      id: "demo-5",
      title: "Go for a walk",
      description: "Take a small break and enjoy some fresh air.",
      priority: "Low",
      category: "Personal",
      status: "Pending",
      dueDate: dateOffset(4),
      createdAt: Date.now(),
    },
  ];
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
            tasks={tasks}
            filteredTasks={filteredTasks}
            activeTab={activeTab}
            setActiveTab={(tab) => {
              setActiveTab(tab);
              if (activeView === "completed" && tab !== "Completed")
                setActiveView("tasks");
            }}
            onToggle={toggleTask}
            onEdit={openEdit}
            onDelete={deleteTask}
            filters={{
              search,
              setSearch,
              priorityFilter,
              setPriorityFilter,
              categoryFilter,
              setCategoryFilter,
              sort,
              setSort,
            }}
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
