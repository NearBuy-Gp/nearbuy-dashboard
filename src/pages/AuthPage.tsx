import { useState } from "react";
import { Box } from "@mui/material";
import Login from "./Login";
import Signup from "./Signup";
import bgImage from "../assets/authBackGround.jpg";

const AuthPage = () => {
  const [mode, setMode] = useState<"signin" | "signup">("signin");

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
      }}
    >
      {/* Overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(15, 23, 42, 0.7)", // dark overlay
          zIndex: 1,
        }}
      />

      {/* Content */}
      <Box
        sx={{
          position: "relative",
          zIndex: 2,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {mode === "signin" ? (
          <Login switchToSignup={() => setMode("signup")} />
        ) : (
          <Signup switchToSignin={() => setMode("signin")} />
        )}
      </Box>
    </Box>
  );
};

export default AuthPage;
