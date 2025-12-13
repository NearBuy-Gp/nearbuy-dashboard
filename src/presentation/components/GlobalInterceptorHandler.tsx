import { useEffect } from "react";
import { useError } from "../../application/context/ErrorContext";
import { setupInterceptors } from "../../infrastructure/network/interceptor";

const GlobalInterceptorHandler = () => {
  const { showError } = useError();

  useEffect(() => {
    setupInterceptors(showError);
  }, [showError]);

  return null;
};

export default GlobalInterceptorHandler;
