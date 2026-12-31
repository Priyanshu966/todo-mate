import axios from "axios";
import {
  getItemsFromLocalStorage,
  setItemsToLocalStorage,
} from "./localStorage";

export const axiosInstance = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = getItemsFromLocalStorage("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

axiosInstance.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response?.status === 401) {
      setItemsToLocalStorage("token", null);
      setItemsToLocalStorage("user", null);
    }

    return Promise.reject(error);
  },
);
