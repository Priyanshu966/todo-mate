import { createSlice } from "@reduxjs/toolkit";
import { getItemsFromLocalStorage } from "../utils/localStorage";

const initialState = {
  tasks: getItemsFromLocalStorage("tasks"),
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
  },
});
export const { setTasks, removeTasks } = tasksSlice.actions;
export default tasksSlice.reducer;
