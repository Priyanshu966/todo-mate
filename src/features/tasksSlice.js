import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getItemsFromLocalStorage,
  setItemsToLocalStorage,
} from "../utils/localStorage";
import { axiosInstance } from "../utils/axios";

const initialState = {
  tasks: getItemsFromLocalStorage("tasks"),
  activeTab: "ALL",
  search: "",
  priorityFilter: "ALL",
  categoryFilter: "ALL",
  sort: "date",
  modalTask: null,
  newTaskStatus: "PENDING",
};

export const getAllTasks = createAsyncThunk(
  "tasks/getAllTasks",
  async (_, thunkAPI) => {
    console.log("getAllTasks");

    try {
      const response = await axiosInstance.get("/tasks");
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const addTask = createAsyncThunk(
  "tasks/addTask",
  async (task, thunkAPI) => {
    try {
      const response = await axiosInstance.post("/tasks", task);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const deleteTask = createAsyncThunk(
  "tasks/deleteTask",
  async (id, thunkAPI) => {
    try {
      const response = await axiosInstance.delete(`/tasks/${id}`);
      return id;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const updateTask = createAsyncThunk(
  "tasks/updateTask",
  async (task, thunkAPI) => {
    try {
      const response = await axiosInstance.put(`/tasks/${task.id}`, task);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  },
);

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    setTasks: (state, action) => {
      state.tasks = action.payload;
      setItemsToLocalStorage("tasks", action.payload);
    },
    removeTasks: (state) => {
      setItemsToLocalStorage("tasks", []);
      state.tasks = [];
    },
    setActiveTab: (state, action) => {
      state.activeTab = action.payload.toUpperCase();
    },
    addSingleTask: (state, action) => {
      state.tasks = [...state.tasks, action.payload];
      setItemsToLocalStorage("tasks", state.tasks);
    },
    setModalTask: (state, action) => {
      state.modalTask = action.payload;
    },
    updateDemoTask: (state, action) => {
      state.tasks = state.tasks.map((task) => {
        return task.id === action.payload.id ? action.payload : task;
      });
      setItemsToLocalStorage("tasks", state.tasks);
    },
    deleteDemoTask: (state, action) => {
      state.tasks = state.tasks.filter((task) => {
        return task.id !== action.payload.id;
      });
      setItemsToLocalStorage("tasks", state.tasks);
    },
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    setPriorityFilter: (state, action) => {
      state.priorityFilter = action.payload.toUpperCase();
    },
    setCategoryFilter: (state, action) => {
      state.categoryFilter = action.payload.toUpperCase();
    },
    setSort: (state, action) => {
      state.sort = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder

      // Extra reducer for getting all the tasks
      .addCase(getAllTasks.pending, (state) => {})
      .addCase(getAllTasks.fulfilled, (state, { payload }) => {
        state.tasks = payload;
        setItemsToLocalStorage("tasks", state.tasks);
      })
      .addCase(getAllTasks.rejected, (state, { payload }) => {})

      // Extra reducer for adding task
      .addCase(addTask.pending, (state) => {})
      .addCase(addTask.fulfilled, (state, { payload }) => {
        state.tasks = [...state.tasks, payload];
        setItemsToLocalStorage("tasks", state.tasks);
      })
      .addCase(addTask.rejected, (state, { payload }) => {})

      // Extra reducer for deleting task
      .addCase(deleteTask.pending, (state) => {})
      .addCase(deleteTask.fulfilled, (state, { payload }) => {
        state.tasks = state.tasks.filter((task) => {
          return task.id !== payload;
        });
        setItemsToLocalStorage("tasks", state.tasks);
      })
      .addCase(deleteTask.rejected, (state, { payload }) => {})

      // Extra reducer for updating task
      .addCase(updateTask.pending, (state) => {})
      .addCase(updateTask.fulfilled, (state, { payload }) => {
        state.tasks = state.tasks.map((task) => {
          return task.id === payload.id ? payload : task;
        });
        setItemsToLocalStorage("tasks", state.tasks);
      })
      .addCase(updateTask.rejected, (state, { payload }) => {});
  },
});
export const {
  setTasks,
  removeTasks,
  setActiveTab,
  addSingleTask,
  setModalTask,
  updateDemoTask,
  setCategoryFilter,
  setPriorityFilter,
  setSearch,
  setSort,
  deleteDemoTask,
} = tasksSlice.actions;

export default tasksSlice.reducer;
