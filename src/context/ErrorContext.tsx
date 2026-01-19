import React, { createContext, ReactNode, useState, useCallback, useContext } from "react";
import ErrorOverlay from "../components/global/ErrorOverlay"; 

interface ErrorContextType {
  errorMessage: string | null;
  showError: (message: string) => void;
  hideError: () => void;
}

// Context
const ErrorContext = createContext<ErrorContextType | undefined>(undefined);

// Provider
export const ErrorProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const showError = useCallback((message: string) => {
    setErrorMessage(message);
  }, []);

  const hideError = useCallback(() => {
    setErrorMessage(null);
  }, []);

  return (
    <ErrorContext.Provider value={{ errorMessage, showError, hideError }}>
      {children}

      {errorMessage && (
        <ErrorOverlay
          message={errorMessage}
          onClose={hideError}
        />
      )}
    </ErrorContext.Provider>
  );
};

export const useError = (): ErrorContextType => {
  const context = useContext(ErrorContext);
  if (!context) throw new Error("useError must be used within ErrorProvider");
  return context;
};
