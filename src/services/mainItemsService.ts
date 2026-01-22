// api/items.ts
import { axiosClient } from "../config/axiosClient";

export const getMainItems = async (categoryId: string) => {
  const res = await axiosClient.get(
    `/categories/${categoryId}/items`
  );
  return res.data;
};
