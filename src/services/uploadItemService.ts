// services/uploadItemImageService.ts

import { axiosClient } from "../config/axiosClient";


export const uploadItemImage = async (file: File) => {
  const formData = new FormData();
  formData.append("image", file); 

  const res = await axiosClient.post(
    "/api/upload/images/items", 
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return res.data; // { url, message }
};