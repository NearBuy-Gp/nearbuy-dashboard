import { Box, Switch, Typography } from "@mui/material";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const HoursTab = () => {
  return (
    <Box>
      {days.map(day => (
        <Box
          key={day}
          sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}
        >
          <Typography>{day}</Typography>
          <Switch />
        </Box>
      ))}
    </Box>
  );
};

export default HoursTab;
