import React, { createContext, ReactNode, useState, useCallback, useContext } from "react";
import ErrorOverlay from "../../presentation/components/global/ErrorOverlay"; 


interface ErrorContextType {
  errorMessage: string | null;
  retryAction?: () => void;
  showError: (message: string, retryAction?: () => void) => void;
  hideError: () => void;
}

// Context
const ErrorContext = createContext<ErrorContextType | undefined>(undefined);

// Provider
export const ErrorProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [retryAction, setRetryAction] = useState<(() => void) | undefined>(undefined);

  const showError = useCallback((message: string, retry?: () => void) => {
    setErrorMessage(message);
    setRetryAction(() => retry);
  }, []);

  const hideError = useCallback(() => {
    setErrorMessage(null);
    setRetryAction(undefined);
  }, []);

  return (
    <ErrorContext.Provider value={{ errorMessage, retryAction, showError, hideError }}>
      {children}
      {/* Global Error Overlay */}
      {errorMessage && (
        <ErrorOverlay
          message={errorMessage}
          onClose={hideError}
          onRetry={retryAction}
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
