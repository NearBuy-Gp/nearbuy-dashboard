import { Box, Typography, LinearProgress } from "@mui/material";

interface StepperHeaderProps {
  step: number;
}

const StepperHeader: React.FC<StepperHeaderProps> = ({ step }) => {
  const totalSteps = 3;
  const progress = ((step + 1) / totalSteps) * 100;

  return (
    <Box
      sx={{
        mb: 4,
        p: 3,
        borderRadius: 2,
        backgroundColor: "background.paper",
        border: "1px solid",
        borderColor: "divider",
      }}
    >
      {/* Title */}
      <Typography variant="h5" fontWeight={600} gutterBottom>
        Your Business Setup
      </Typography>

      {/* Subtitle */}
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mb: 2 }}
      >
        Get your business listed in 3 simple steps
      </Typography>

      {/* Step info */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 1,
        }}
      >
        <Typography variant="caption" color="text.secondary">
          Step {step + 1} of {totalSteps}
        </Typography>

        <Typography variant="caption" fontWeight={500}>
          {Math.round(progress)}%
        </Typography>
      </Box>

      {/* Progress */}
      <LinearProgress
        variant="determinate"
        value={progress}
        sx={{
          height: 6,
          borderRadius: 3,
          backgroundColor: "action.hover",
          "& .MuiLinearProgress-bar": {
            borderRadius: 3,
          },
        }}
      />
    </Box>
  );
};

export default StepperHeader;
