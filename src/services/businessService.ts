import { axiosClient } from "../config/axiosClient";
import { BusinessOnboardingData } from "../context/BusinessOnboardingContext";

export const businessService = {
  createBusiness(data: BusinessOnboardingData) {

    console.log(" Token:", localStorage.getItem("token"));
    return axiosClient.post("/api/business/register", data);
  },
};
