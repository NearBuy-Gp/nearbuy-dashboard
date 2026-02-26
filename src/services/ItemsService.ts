import {axiosClient} from "../config/axiosClient";

export const addManualItem = (businessId: string, data: any) => {
  return axiosClient.post(
    `/api/${businessId}/item/add-manual`,
    data
  );
};

export const getBusinessItems = async (businessId: string) => {
  const res = await axiosClient.get(`/api/business/${businessId}/items`);
  return res.data;
};

export const getItemById = (businessId: string, itemId: string) => {
  return axiosClient.get(`/api/${businessId}/item/${itemId}`);
};

export const updateItem = (
  businessId: string,
  itemId: string,
  payload: any
) => {
  return axiosClient.patch(`/api/${businessId}/item/${itemId}`, payload);
};

export const deleteItem = (businessId: string, itemId: string) => {
  return axiosClient.delete(`/api/${businessId}/item/${itemId}`);
};


