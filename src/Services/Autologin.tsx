// authService.ts
import axios from "axios";
import api from "../api/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Environment } from "../api/apiEnvironments";

const STATIC_CREDENTIALS = {
  username: "Dashboard@gmail.com",
  password: "123456",
};


export const autoLogin = async () => {
  try {
    const existingToken = await AsyncStorage.getItem("token");

    if (existingToken) return;

    const response = await axios.post(
      `${Environment.baseUrl}/Login/authenticate`,
      STATIC_CREDENTIALS
    );
    
    const token = response.data.data.accessToken;

    await AsyncStorage.setItem("token", token);

    console.log("Auto login success");
  } catch (error) {
    console.log("this is the catch");
    console.log("Auto login failed", error);
  }
};