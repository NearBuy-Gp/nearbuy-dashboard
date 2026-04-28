import {axiosClient} from "../config/axiosClient";

export const addManualItem = (businessId: string, data: any) => {
  return axiosClient.post(
    `/api/${businessId}/item/add-manual`,
    data
  );
};


export const addBulkItems = async (
  businessId: string,
  items: any[]
) => {
  const res = await axiosClient.post(
    `/api/${businessId}/item/add-bulk`,
    items
  );

  return res.data;
};

export const getBusinessItems = async (businessId: string) => {
  const res = await axiosClient.get(
    `/api/business/${businessId}/items?page=1&limit=100`
  );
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

export const uploadMenuAndExtractItems = async (
    businessId: string,
  file: File,
  businessCategory: string,
  businessType: string
) => {
  const formData = new FormData();
  formData.append("file", file);

  const baseUrl = process.env.REACT_APP_API_BASE_URL;

  const response = await fetch(
    `${baseUrl}/api/${businessId}/item/upload/raw/batch?businessCategory=${businessCategory}&businessType=${businessType}`,
    {
      method: "POST",
      body: formData,
    }
  );

  if (!response.ok) {
    throw new Error("Upload failed");
  }

  return response.json();
};


