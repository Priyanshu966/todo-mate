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

import { PublicRoute, Landing, ProtectedRoute } from "./pages";

function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <SharedLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Home />} />
          <Route path="my-tasks" element={<MyTasks />} />
          <Route path="sticky-notes" element={<StickyNotes />} />
          <Route path="upcoming" element={<Upcoming />} />
          <Route path="completed" element={<Completed />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route
          path="landing"
          element={
            <PublicRoute>
              <Landing />
            </PublicRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
