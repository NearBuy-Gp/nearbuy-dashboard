import { Box, Container, Typography } from "@mui/material";
import BusinessStepper from "../components/onboarding/StepperHeader";
import Step1BusinessInfo from "../components/onboarding/Step1BusinessInfo";
import { BusinessOnboardingProvider } from "../context/BusinessOnboardingContext";
import bgImage from "../assets/authBackGround.jpg";

export default function CreateBusinessPage() {
  return (
    <BusinessOnboardingProvider>
      {/* ===== Page Background ===== */}
      <Box
        sx={{
          minHeight: "100vh",
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      >
        {/* ===== Overlay ===== */}
         <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(15, 23, 42, 0.7)", // dark overlay
          zIndex: 1,
        }}
      />

        {/* ===== Content ===== */}
        <Box
          sx={{
            position: "relative",
            zIndex: 2,
            py: 6,
          }}
        >
          <Container maxWidth="md">
            {/* Header */}
            <Box textAlign="center" mb={3}>
  <Typography
    variant="h5"
    fontWeight={700}
    sx={{ color: "#fff" }}
  >
    NearBuy Business Setup
  </Typography>

  <Typography
    variant="body2"
    sx={{ color: "rgba(255,255,255,0.8)" }}
  >
    Complete your profile in 4 guided steps
  </Typography>
</Box>


            <BusinessStepper />
            <Step1BusinessInfo />
          </Container>
        </Box>
      </Box>
    </BusinessOnboardingProvider>
  );
}
