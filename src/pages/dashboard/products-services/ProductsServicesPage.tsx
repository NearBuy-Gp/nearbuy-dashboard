import { useBusinessOnboarding } from "../../../context/BusinessOnboardingContext";
import ProductsPage from "./ProductsPage";
import ServicesPage from "./ServicesPage";

export default function ProductsServicesPage() {
  const { data } = useBusinessOnboarding();

  const isProductBusiness =
    data.category === "store" || data.category === "restaurant";

  return isProductBusiness ? <ProductsPage /> : <ServicesPage />;
}
