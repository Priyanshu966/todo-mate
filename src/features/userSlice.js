import axios from "axios";
import {
  getItemsFromLocalStorage,
  setItemsToLocalStorage,
} from "../utils/localStorage";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const user = getItemsFromLocalStorage("user");
const token = getItemsFromLocalStorage("token");

const initialState = {
  isLoading: false,
  user: user,
  token: token,
  isDemo: user?.isDemo ?? false,
  activeView: "landing",
  modalOpen: false,
  mobileOpen: false,
  toast: "",
};

const url = "http://localhost:8080/api/auth";

export const registerUser = createAsyncThunk(
  "user/registerUser",
  async (userData, thunkAPI) => {
    try {
      const response = await axios.post(url + "/register", userData);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  },
);

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    isLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    loginDemoUser: (state, action) => {
      state.user = action.payload;
      state.isDemo = action.payload?.isDemo;
    },
    logoutUser: (state) => {
      state.user = null;
      state.token = null;
      setItemsToLocalStorage("user", null);
      setItemsToLocalStorage("token", null);
    },
    setModalOpen: (state, action) => {
      state.modalOpen = action.payload;
    },
    setMobileOpen: (state, action) => {
      state.mobileOpen = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(registerUser.fulfilled, (state, { payload }) => {
        const { token, user } = payload;
        state.user = user;
        state.token = token;
        state.isLoading = false;

        setItemsToLocalStorage("user", user);
        setItemsToLocalStorage("token", token);
      })
      .addCase(registerUser.rejected, (state, { payload }) => {
        state.isLoading = false;
      });
  },
});

export const {
  isLoading,
  loginDemoUser,
  logoutUser,
  setMobileOpen,
  setModalOpen,
} = userSlice.actions;
export default userSlice.reducer;
