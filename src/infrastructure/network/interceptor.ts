import { axiosClient } from "./axiosClient";
import { AxiosError } from "axios";

let interceptorId: number | null = null;

export const setupInterceptors = (
  onError: (message: string) => void
) => {
  if (interceptorId !== null) {
    axiosClient.interceptors.response.eject(interceptorId);
  }

  interceptorId = axiosClient.interceptors.response.use(
    (response) => response,
    (error: AxiosError<any>) => {
      const message =
        (error.response?.data as any)?.message ||
        error.message ||
        "Something went wrong, please try again";

      onError(message);

      return Promise.reject(error);
    }
  );


  
};
