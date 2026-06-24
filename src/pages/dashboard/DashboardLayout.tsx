import { Box } from "@mui/material";
import { Outlet, useParams, Navigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import { useEffect, useState, useRef } from "react";
import { useBusinessOnboarding } from "../../context/BusinessOnboardingContext";
import { getOwnerBusiness } from "../../services/businessService";

export default function DashboardLayout() {
  const { businessId } = useParams();
  const { setData, setBusinessId ,setRate } = useBusinessOnboarding();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchedRef = useRef(false); // 


  useEffect(() => {
    if (!businessId || fetchedRef.current) return;

    fetchedRef.current = true;

    setBusinessId(businessId);

    getOwnerBusiness(businessId)
      .then((res) => {
        setData(res);
        setRate(res.rate ?? 0);
      })
      .catch((err) => {
        console.error("Failed to load business", err);
        setError(true);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [businessId]);

  if (loading) return <Box p={4}>Loading...</Box>;
  if (error) return <Navigate to="/login" replace />;

  return (
    <Box display="flex">
      <Sidebar />
      <Box flex={1} p={4} bgcolor="#f9fafb" minHeight="100vh">
        <Outlet />
      </Box>
    </Box>
  );
}
