// src/services/authService.ts
import { axiosClient } from "../config/axiosClient";

export const register = async (data: {
  email: string;
  password: string;
  role: string;
}) => {
 const res = await axiosClient.post("/api/auth/register", data);
  return res.data;
};

export const login = async (data: {
  email: string;
  password: string;
}) => {
  const response = await axiosClient.post("/api/auth/signin", data);
  return response.data;
};

