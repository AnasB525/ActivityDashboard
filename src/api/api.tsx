// api.ts
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Environment } from "./apiEnvironments";

const api = axios.create({
  baseURL: Environment.baseUrl,
});

// Attach Token
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Handle Token Expiration
// api.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const originalRequest = error.config;

//     if (error.response?.status === 401 && !originalRequest._retry) {
//       originalRequest._retry = true;

//       console.log("Token expired → re-login");
//       await AsyncStorage.removeItem("token");
//       await autoLogin();
//       const newToken = await AsyncStorage.getItem("token");
//       if (newToken) {
//         originalRequest.headers.Authorization = `Bearer ${newToken}`;
//       }

//       return api(originalRequest);
//     }

//     return Promise.reject(error);
//   }
// );

export default api;