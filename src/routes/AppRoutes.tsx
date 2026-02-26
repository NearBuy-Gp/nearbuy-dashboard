import { Routes, Route, Navigate } from "react-router-dom";
import AuthPage from "../pages/AuthPage";
import CreateStorePage from "../pages/CreateBusinessPage";
import DashboardLayout from "../pages/dashboard/DashboardLayout";
import StoreProfilePage from "../pages/dashboard/businessProfile/StoreProfilePage";
import AnalyticsOverview from "../pages/dashboard/AnalyticsOverview";

import ProductsServicesPage from "../pages/dashboard/products-services/ProductsServicesPage"

export default function AppRoutes() {
  return (
    <Routes>
      {/* Auth */}
      <Route path="/" element={<AuthPage />} />

      {/* Onboarding */}
      <Route path="/create-store" element={<CreateStorePage />} />

      {/* Dashboard */}
     <Route path="/dashboard/:businessId" element={<DashboardLayout />}>
     <Route index element={<Navigate to="analytics" replace />} />
      <Route path="analytics" element={<AnalyticsOverview />} />
     <Route path="products" element={<ProductsServicesPage />} />
      <Route path="profile" element={<StoreProfilePage />} />
      </Route>


      {/* fallback */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
