import { axiosClient } from "../config/axiosClient";
import { BusinessOnboardingData } from "../context/BusinessOnboardingContext";

export const businessService = {
  createBusiness(data: BusinessOnboardingData) {
    console.log(" Token:", localStorage.getItem("token"));
    return axiosClient.post("/api/business/register", data);
  },
};


export const getOwnerBusiness = async (id: string) => {
  const res = await axiosClient.get(`/api/business/${id}/owner`);
  return res.data; 
};

export const updateBusiness = async (id: string, data: any) => {
  return axiosClient.patch(`/api/business/${id}`, data);
};

