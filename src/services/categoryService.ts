import { axiosClient } from "../config/axiosClient";

export const getCategories = async () => {
  const res = await axiosClient.get("/categories");
  return res.data;
};

export const getSubCategories = async (categoryId: string) => {
  const res = await axiosClient.get(`/categories/${categoryId}/subcategories`);
  return res.data;
};
