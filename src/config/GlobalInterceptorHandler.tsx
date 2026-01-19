import { useEffect } from "react";
import { setupInterceptors } from "./interceptor";

const GlobalInterceptorHandler = () => {
  useEffect(() => {
    setupInterceptors(); 
  }, []);

  return null;
};

export default GlobalInterceptorHandler;
