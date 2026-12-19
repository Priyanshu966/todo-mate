import { Outlet } from "react-router";
import {
  CategoryCard,
  Header,
  OverviewCard,
  QuickAdd,
  QuoteCard,
  Sidebar,
} from "../../components";

const SharedLayout = () => {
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
          <div className="dashboard-grid">
            <div className="dashboard-main">
              <Outlet />
              <div className="dashboard-side">
                <CategoryCard />
                <OverviewCard />
                <QuoteCard />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SharedLayout;
