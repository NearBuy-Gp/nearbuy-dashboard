import { Box, Container } from "@mui/material";
import { useState } from "react";
import StepperHeader from "../../components/store/StepperHeader";
import StoreStepper from "../../components/store/StoreStepper";
import StoreFormCard from "../../components/store/StoreFormCard";
import bgImage from "../../assets/authBackGround.jpg";

const CreateStorePage = () => {
  const [step, setStep] = useState(0); // 0 Info | 1 Products | 2 AR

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
      <Container
        maxWidth="md"
        sx={{
          position: "relative",
          zIndex: 2,
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          py: 6,
        }}
      >
        <StepperHeader step={step} />
        <StoreStepper step={step} />
        <StoreFormCard />
      </Container>
    </Box>
  );
};

export default CreateStorePage;
