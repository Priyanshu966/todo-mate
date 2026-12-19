import { Outlet } from "react-router";
import { Header, Sidebar } from "../../components";

const SharedLayout = () => {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-area">
        <Header />
      </main>
      <section>
        <Outlet />
      </section>
    </div>
  );
};

export default SharedLayout;
