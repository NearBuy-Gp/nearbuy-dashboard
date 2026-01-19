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
import { useError } from "../context/ErrorContext";
import { register } from "../services/authService";
import { useNavigate } from "react-router-dom";

interface SignupProps {
  switchToSignin: () => void;
}

const validatePassword = (password: string) => {
  const minLength = /.{8,}/;
  const hasUpper = /[A-Z]/;
  const hasNumber = /\d/;

  if (!minLength.test(password))
    return "Password must be at least 8 characters";
  if (!hasUpper.test(password))
    return "Password must contain an uppercase letter";
  if (!hasNumber.test(password))
    return "Password must contain a number";

  return null;
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Signup: React.FC<SignupProps> = ({ switchToSignin }) => {
  const { showError } = useError();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    confirmPassword?: string;
  }>({});

  const handleSignup = async () => {
    const newErrors: typeof errors = {};

    // Frontend validation
    if (!email) newErrors.email = "Email is required";
    else if (!emailRegex.test(email))
      newErrors.email = "Please enter a valid email address";

    if (!password) newErrors.password = "Password is required";
    if (!confirmPassword)
      newErrors.confirmPassword = "Confirm password is required";

    const passwordError = validatePassword(password);
    if (passwordError) newErrors.password = passwordError;

    if (password && confirmPassword && password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return; 
    }

    setErrors({});

    try {
      setLoading(true);

        const response = await register({ email, password, role: "user" });
        localStorage.setItem("token", response.accessToken);

        //console.log("Token from backend:", response.accessToken);

      navigate("/create-store");
    } catch (error: any) {
      const backendMessage = error?.response?.data?.message;

      // Case 1: backend returns { email: "email must be an email" }
      if (backendMessage?.email) {
        setErrors({ email: backendMessage.email });
        return; //  local only
      }

      // Case 2: backend returns array of messages
      if (Array.isArray(backendMessage)) {
        const emailError = backendMessage.find((msg: string) =>
          msg.toLowerCase().includes("email")
        );
        if (emailError) {
          setErrors({ email: emailError });
          return; //  local only
        }
      }

      // Case 3: backend returns string
      if (typeof backendMessage === "string") {
        if (
          backendMessage.toLowerCase().includes("email") ||
          backendMessage.toLowerCase().includes("invalid") ||
          backendMessage.toLowerCase().includes("format")
        ) {
          setErrors({ email: backendMessage });
          return; // local only
        }
      }

      // Fallback → global error
      showError("Something went wrong. Please try again.");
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
        value="signup"
        sx={{ mb: 3, backgroundColor: "#F1F5F9", borderRadius: 3 }}
      >
        <ToggleButton value="signin" onClick={switchToSignin}>
          Sign In
        </ToggleButton>
        <ToggleButton value="signup">Sign Up</ToggleButton>
      </ToggleButtonGroup>

      <Typography variant="h5" fontWeight={600}>
        Create Account
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Get started with your business dashboard
      </Typography>

      <TextField
        fullWidth
        label="Email"
        margin="normal"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={!!errors.email}
        helperText={errors.email}
      />

      <TextField
        fullWidth
        label="Password"
        type="password"
        margin="normal"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={!!errors.password}
        helperText={errors.password}
      />

      <TextField
        fullWidth
        label="Confirm Password"
        type="password"
        margin="normal"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        error={!!errors.confirmPassword}
        helperText={errors.confirmPassword}
      />

      <Button
        fullWidth
        variant="contained"
        disabled={loading}
        onClick={handleSignup}
        sx={{
          mt: 3,
          py: 1.3,
          borderRadius: 2,
          background: "linear-gradient(90deg, #020617 0%, #0F172A 100%)",
        }}
      >
        {loading ? "Creating account..." : "Create Account"}
      </Button>
    </Paper>
  );
};

export default Signup;
