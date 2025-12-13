import React from "react";
import { useError } from "../../application/context/ErrorContext";
import ErrorOverlay from "../components/ErrorOverlay";

const GlobalErrorHandler: React.FC = () => {
  const { errorMessage, hideError, retryAction } = useError();

  if (!errorMessage) return null;

  return <ErrorOverlay message={errorMessage} onClose={hideError} onRetry={retryAction} />;
};

export default GlobalErrorHandler;
