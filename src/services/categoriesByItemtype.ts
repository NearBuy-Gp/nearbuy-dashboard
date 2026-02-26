import { axiosClient } from "../config/axiosClient"

export interface Category {
  _id: string;
  key: string;
  itemType: string;
}


export const getCategoriesByItemType = (itemType: string) => {
  return axiosClient.get<Category[]>(
    `/api/categories/${itemType}`
  );
};
