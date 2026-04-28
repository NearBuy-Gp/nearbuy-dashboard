import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import StorefrontIcon from "@mui/icons-material/Storefront";
import { login } from "../services/authService";
import { useError } from "../context/ErrorContext";
import { useNavigate } from "react-router-dom";

interface LoginProps {
  switchToSignup: () => void;
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Login: React.FC<LoginProps> = ({ switchToSignup }) => {
  const { showError } = useError();

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [generalError, setGeneralError] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);

  const validateFields = () => {
    let valid = true;

    if (!email) {
      setEmailError("Email is required");
      valid = false;
    } else if (!emailRegex.test(email)) {
      setEmailError("Invalid email format");
      valid = false;
    } else {
      setEmailError(null);
    }

    if (!password) {
      setPasswordError("Password is required");
      valid = false;
    } else {
      setPasswordError(null);
    }

    return valid;
  };

  const handleLogin = async () => {
    if (!validateFields()) return;

    try {
      setLoading(true);
      setGeneralError(null);
      setEmailError(null);
      setPasswordError(null);

      const response = await login({ email, password });

      localStorage.setItem("token", response.accessToken);
      console.log(response.accessToken)
      const businessId = response.userPayload.businessId;
      //console.log("businessId", businessId);


  

        //  go to dashboard
       navigate(`/dashboard/${businessId}`);

  }  

    catch (error: any) {
      const backendMessage = error?.response?.data?.message;
      if (
        typeof backendMessage === "string" &&
        (backendMessage.toLowerCase().includes("email") ||
          backendMessage.toLowerCase().includes("password") ||
          backendMessage.toLowerCase().includes("user"))
      ) {
        setGeneralError("Invalid email or password. Please try again.");
      } else {
        showError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper sx={{ width: 420, p: 4, borderRadius: 4 }}>
      <Box display="flex" justifyContent="center" mb={2}>
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: 2,
            backgroundColor: "#0F172A",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <StorefrontIcon sx={{ color: "white" }} />
        </Box>
      </Box>

      <ToggleButtonGroup
        fullWidth
        exclusive
        value="signin"
        sx={{ mb: 3, backgroundColor: "#F1F5F9", borderRadius: 3 }}
      >
        <ToggleButton value="signin">Sign In</ToggleButton>
        <ToggleButton value="signup" onClick={switchToSignup}>
          Sign Up
        </ToggleButton>
      </ToggleButtonGroup>

      <Typography variant="h5" fontWeight={600}>
        Welcome Back
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Sign in to your business account
      </Typography>

      <TextField
        fullWidth
        label="Email"
        margin="normal"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          setEmailError(null);
          setGeneralError(null);
        }}
        error={!!emailError}
        helperText={emailError}
      />

      <TextField
        fullWidth
        label="Password"
        type="password"
        margin="normal"
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);
          setPasswordError(null);
          setGeneralError(null);
        }}
        error={!!passwordError}
        helperText={passwordError}
      />

      {generalError && (
        <Typography color="error" sx={{ mt: 1, mb: 1 }}>
          {generalError}
        </Typography>
      )}

      <Button
        fullWidth
        variant="contained"
        disabled={loading}
        onClick={handleLogin}
        sx={{
          mt: 3,
          py: 1.3,
          borderRadius: 2,
          background: "linear-gradient(90deg, #020617 0%, #0F172A 100%)",
        }}
      >
        {loading ? "Signing in..." : "Sign In"}
      </Button>
    </Paper>
  );
};

export default Login;
