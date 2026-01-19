import { Box, Paper, Typography } from "@mui/material";

const steps = [
  { title: "Store Info", subtitle: "Business details" },
  { title: "Products", subtitle: "Your offerings" },
  { title: "AR Setup", subtitle: "Location pin" },
];

const StoreStepper = ({ step }: { step: number }) => {
  return (
    <Box sx={{ display: "flex", gap: 2, mb: 4 }}>
      {steps.map((s, i) => (
        <Paper
          key={s.title}
          sx={{
            flex: 1,
            p: 2,
            borderRadius: 2,
            backgroundColor: i === step ? "#000" : "#fff",
            color: i === step ? "#fff" : "#000",
          }}
        >
          <Typography fontWeight={600}>{s.title}</Typography>
          <Typography fontSize={13}>{s.subtitle}</Typography>
        </Paper>
      ))}
    </Box>
  );
};

export default StoreStepper;
