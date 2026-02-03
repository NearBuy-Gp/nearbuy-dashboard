import { axiosClient } from "./axiosClient";
import { AxiosError } from "axios";

let interceptorId: number | null = null;

export const setupInterceptors = () => {
  if (interceptorId !== null) {
    axiosClient.interceptors.response.eject(interceptorId);
  }

  interceptorId = axiosClient.interceptors.response.use(
    (response) => response,
    (error: AxiosError<any>) => {
      return Promise.reject(error);
    },
  );
};
