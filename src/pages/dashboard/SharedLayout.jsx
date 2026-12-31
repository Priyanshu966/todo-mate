import { Outlet } from "react-router";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  CategoryCard,
  Header,
  OverviewCard,
  QuickAdd,
  QuoteCard,
  Sidebar,
  TaskModal,
} from "../../components";
import { useSelector } from "react-redux";

const SharedLayout = () => {
  const { modalOpen } = useSelector((store) => store.user);

  // Functions to be implemented
  const viewTitle = "My tasks";
  const activeView = "mytasks";
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-area">
        <Header />
        <div className="content-area">
          <QuickAdd />
          {activeView !== "home" && (
            <div className="view-title-row">
              <div>
                <span className="eyebrow">YOUR WORKSPACE</span>
                <h2>{viewTitle}</h2>
              </div>
              {activeView === "upcoming" && (
                <span className="view-helper">
                  A little planning goes a long way 🌤
                </span>
              )}
            </div>
          )}
          <Outlet />
        </div>
      </main>
      {modalOpen && <TaskModal />}
      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        theme="colored"
        newestOnTop
        toastClassName="toast"
      />
    </div>
  );
};

export default SharedLayout;
