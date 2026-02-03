import { Routes, Route, Navigate } from "react-router-dom";
import AuthPage from "../pages/AuthPage";
import CreateStorePage from "../pages/CreateBusinessPage";
import DashboardLayout from "../pages/dashboard/DashboardLayout";
import AnalyticsOverview from "../pages/dashboard/AnalyticsOverview";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Auth */}
      <Route path="/" element={<AuthPage />} />

      {/* Onboarding */}
      <Route path="/create-store" element={<CreateStorePage />} />

      {/* Dashboard */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route path="analytics" element={<AnalyticsOverview />} />
        <Route path="products" element={<div>Coming soon</div>} />
        <Route path="profile" element={<div>Coming soon</div>} />

        {/* default dashboard */}
        <Route index element={<Navigate to="analytics" />} />
      </Route>

      {/* fallback */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
