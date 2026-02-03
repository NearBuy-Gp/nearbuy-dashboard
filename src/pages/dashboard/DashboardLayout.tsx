import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function DashboardLayout() {
  return (
    <Box display="flex">
      <Sidebar />
      <Box flex={1} p={4} bgcolor="#f9fafb" minHeight="100vh">
        <Outlet />
      </Box>
    </Box>
  );
}
