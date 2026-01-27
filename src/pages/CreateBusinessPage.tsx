import { Box, Container, Typography } from "@mui/material";

import BusinessStepper from "../components/onboarding/StepperHeader";
import Step1BusinessInfo from "../components/onboarding/Step1BusinessInfo";
import Step2Location from "../components/onboarding/Step2Location";
import Step3Operations from "../components/onboarding/Step3Operations";

import { BusinessOnboardingProvider } from "../context/BusinessOnboardingContext";
import { BusinessStepperProvider } from "../context/BusinessStepperContext";
import { useBusinessStepper } from "../context/BusinessStepperContext";

import bgImage from "../assets/authBackGround.jpg";

/* ================= CONTENT ================= */

function CreateBusinessContent() {
  const { activeStep } = useBusinessStepper();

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
          backgroundColor: "rgba(15, 23, 42, 0.7)",
          zIndex: 1,
        }}
      />

      {/* Content */}
      <Box sx={{ position: "relative", zIndex: 2, py: 6 }}>
        <Container maxWidth="md">
          {/* Header */}
          <Box textAlign="center" mb={3}>
            <Typography variant="h5" fontWeight={700} sx={{ color: "#fff" }}>
              NearBuy Business Setup
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "rgba(255,255,255,0.8)" }}
            >
              Complete your profile in 3 guided steps
            </Typography>
          </Box>

          {/* Stepper */}
          <BusinessStepper />

          {/* Steps */}
          {activeStep === 1 && <Step1BusinessInfo />}
          {activeStep === 2 && <Step2Location />}
          {activeStep === 3 && <Step3Operations />}
        </Container>
      </Box>
    </Box>
  );
}

/* ================= PAGE ================= */

export default function CreateBusinessPage() {
  return (
    <BusinessStepperProvider>
      <BusinessOnboardingProvider>
        <CreateBusinessContent />
      </BusinessOnboardingProvider>
    </BusinessStepperProvider>
  );
}
