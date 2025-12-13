import axios from "axios";

export const axiosClient = axios.create({
  //change base url with process.env.REACT_APP_API_BASE_URL || "https://api.example.com"
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});
