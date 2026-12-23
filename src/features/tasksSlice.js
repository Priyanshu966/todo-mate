import { createSlice } from "@reduxjs/toolkit";
import { getItemsFromLocalStorage } from "../utils/localStorage";

const initialState = {
  tasks: getItemsFromLocalStorage("tasks"),
  activeTab: "ALL",
  search: "",
  priorityFilter: "ALL",
  categoryFilter: "ALL",
  sort: "date",
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    setTasks: (state, action) => {
      state.tasks = action.payload;
    },
    removeTasks: (state) => {
      state.tasks = [];
    },
    setActiveTab: (state, action) => {
      state.activeTab = action.payload.toUpperCase();
    },
  },
});
export const { setTasks, removeTasks, setActiveTab } = tasksSlice.actions;
export default tasksSlice.reducer;
