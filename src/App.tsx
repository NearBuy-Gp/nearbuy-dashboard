import { ErrorProvider } from "./context/ErrorContext";
import GlobalInterceptorHandler from "./config/GlobalInterceptorHandler";
import { CssBaseline } from "@mui/material";
import AppRoutes from "./routes/AppRoutes";
import { BusinessOnboardingProvider } from "../src/context/BusinessOnboardingContext";

function App() {
  return (
    <ErrorProvider>
      <GlobalInterceptorHandler />
      <CssBaseline />
         <BusinessOnboardingProvider>
        <AppRoutes />
      </BusinessOnboardingProvider>

    </ErrorProvider>
  );
}

export default App;
