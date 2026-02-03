import { Box, Paper, Typography, LinearProgress } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import StoreIcon from "@mui/icons-material/Store";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import { useBusinessStepper } from "../../context/BusinessStepperContext";

const steps = [
  {
    id: 1,
    title: "Business Info",
    subtitle: "Business basics",
    icon: <StoreIcon />,
  },
  {
    id: 2,
    title: "Location",
    subtitle: "Address & branches",
    icon: <LocationOnIcon />,
  },
  {
    id: 3,
    title: "Operations",
    subtitle: "Hours & facilities",
    icon: <AccessTimeIcon />,
  },
  {
    id: 4,
    title: "AR Placement",
    subtitle: "Virtual pin",
    icon: <CameraAltIcon />,
  },
];

export default function StepperHeader() {
  const { activeStep, completedSteps, goToStep } = useBusinessStepper();

  const totalSteps = steps.length;
  const progress = Math.round((activeStep / totalSteps) * 100);

  return (
    <Paper variant="outlined" sx={{ p: 4, mb: 3, borderRadius: 2 }}>
      {/* ====== Progress Text ====== */}
      <Typography fontWeight={600}>{progress}% Complete</Typography>
      <Typography variant="caption">
        Step {activeStep} of {totalSteps}
      </Typography>

      {/* ====== Progress Line (NEW) ====== */}
      <LinearProgress
        variant="determinate"
        value={progress}
        sx={{
          mt: 1.5,
          mb: 2,
          height: 6,
          borderRadius: 3,
          backgroundColor: "#e0e0e0",
          "& .MuiLinearProgress-bar": {
            backgroundColor: "black",
          },
        }}
      />

      {/* ====== Steps ====== */}
      <Box display="grid" gridTemplateColumns="repeat(4,1fr)" gap={2}>
        {steps.map((step) => {
          const isCompleted = completedSteps.includes(step.id as any);
          const isActive = activeStep === step.id;

          return (
            <Box
              key={step.id}
              onClick={() => goToStep(step.id as any)}
              sx={{
                p: 2,
                height: 98,
                textAlign: "center",
                borderRadius: 2,
                borderColor: "#F9FAFB",
                border: "0.25px solid rgba(0,0,0,0.08)",
                cursor: step.id <= activeStep ? "pointer" : "not-allowed",
                bgcolor: isActive ? "black" : "#F9FAFB",
                color: isActive ? "white" : "#111827",
                opacity: step.id > activeStep ? 0.5 : 1,
              }}
            >
              <Box mb={1}>
                {isCompleted ? <CheckCircleIcon color="success" /> : step.icon}
              </Box>
              <Typography fontSize={12}>{step.title}</Typography>
              <Typography
                fontSize={8}
                sx={{
                  color: isActive ? "rgba(240, 239, 239, 0.91)" : "#767676",
                }}
              >
                {step.subtitle}
              </Typography>
            </Box>
          );
        })}
      </Box>
    </Paper>
  );
}
