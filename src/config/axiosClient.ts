import axios from "axios";

export const axiosClient = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosClient.interceptors.response.use(
  (response) => {
    console.log(" RESPONSE:", response);
    return response;
  },
  (error) => {
    console.error(" ERROR STATUS:", error.response?.status);
    console.error(" ERROR DATA:", error.response?.data);
    return Promise.reject(error);
  },
);
