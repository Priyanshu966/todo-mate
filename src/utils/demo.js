import { dateOffset } from "./date";

export const demoUser = {
  id: "demo-account",
  name: "Garden Guest",
  email: "demo@todomate.local",
  isDemo: true,
  createdAt: Date.now(),
};

export const demoTasks = [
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
