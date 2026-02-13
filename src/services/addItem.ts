import {axiosClient} from "../config/axiosClient";

export const addManualItem = (businessId: string, data: any) => {
  return axiosClient.post(
    `/api/${businessId}/item/add-manual`,
    data
  );
};
