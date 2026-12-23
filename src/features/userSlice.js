import { getItemsFromLocalStorage } from "../utils/localStorage";
import { createSlice } from "@reduxjs/toolkit";

const user = getItemsFromLocalStorage("user");

const initialState = {
  isLoading: false,
  user: user,
  isDemo: user?.isDemo ?? false,
  activeView: "landing",
  modalOpen: false,
  modalTask: null,
  newTaskStatus: "PENDING",
  mobileOpen: false,
  toast: "",
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    isLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    loginUser: (state, action) => {
      state.user = action.payload;
      state.isDemo = action.payload?.isDemo;
    },
    logoutUser: (state) => {
      state.user = null;
      state.isDemo = false;
    },
  },
});

export const { isLoading, loginUser, logoutUser } = userSlice.actions;
export default userSlice.reducer;
