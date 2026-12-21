import { BrowserRouter as Router, Routes, Route } from "react-router";
import {
  Home,
  MyTasks,
  StickyNotes,
  Upcoming,
  Completed,
  Analytics,
  Settings,
} from "./pages/dashboard";
import SharedLayout from "./pages/dashboard/SharedLayout";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SharedLayout />}>
          <Route index element={<Home />} />
          <Route path="my-tasks" element={<MyTasks />} />
          <Route path="sticky-notes" element={<StickyNotes />} />
          <Route path="upcoming" element={<Upcoming />} />
          <Route path="completed" element={<Completed />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
