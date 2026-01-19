import { Routes, Route } from "react-router-dom";
import AuthPage from "./pages/AuthPage";
import CreateStorePage from "./pages/store/CreateStorePage";
import { ErrorProvider } from "./context/ErrorContext";
import GlobalInterceptorHandler from "./config/GlobalInterceptorHandler";
import { CssBaseline } from "@mui/material";

function App() {
  return (
    <ErrorProvider>
      <GlobalInterceptorHandler />
      <CssBaseline />

      <Routes>
        <Route path="/" element={<AuthPage />} />
        <Route path="/create-store" element={<CreateStorePage />} />
      </Routes>
    </ErrorProvider>
  );
}

export default App;
