import { Box, TextField, Button } from "@mui/material";

const LocationTab = () => {
  return (
    <Box>
      <TextField fullWidth label="Address" sx={{ mb: 2 }} />

      <Box
        sx={{
          height: 260,
          borderRadius: 2,
          background: "linear-gradient(135deg,#e0f2fe,#ede9fe)",
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        📍
        <Button
          size="small"
          variant="contained"
          sx={{ position: "absolute", bottom: 12, right: 12 }}
        >
          Drag marker to adjust
        </Button>
      </Box>
    </Box>
  );
};

export default LocationTab;
