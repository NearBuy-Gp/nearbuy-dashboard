import {
  Box,
  List,
  ListItemButton,
  ListItemText,
  Typography,
} from "@mui/material";
import { NavLink } from "react-router-dom";
import { useBusinessOnboarding } from "../../context/BusinessOnboardingContext";


const navItems = [
  { label: "Overview", path: "/dashboard/analytics" },
  { label: "Products / Services", path: "/dashboard/products" },
  { label: "Business Profile", path: "/dashboard/profile" },
];

export default function Sidebar() {
  const { data } = useBusinessOnboarding();

  return (
    <Box
      sx={{
        width: 300,
        height: "100vh",
        bgcolor: "#000",
        color: "#fff",
        p: 2,
        position: "relative",
      }}
    >
      <Typography variant="h6" mb={3}>
        NearBuy
        <Typography variant="caption" display="block">
          Admin Panel
        </Typography>
      </Typography>

      <List>
        {navItems.map((item) => (
          <ListItemButton
            key={item.path}
            component={NavLink}
            to={item.path}
            sx={{
              borderRadius: 2,
              mb: 1,
              "&.active": {
                bgcolor: "#fff",
                color: "#000",
              },
            }}
          >
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>

      {/* Business info */}
      <Box
        sx={{
          position: "absolute",
          bottom: 24,
          left: 16,
          right: 16,
          borderTop: "1px solid rgba(255,255,255,0.1)",
          pt: 2,
        }}
      >
        <Typography fontWeight={600}>
          {data.name || "Your Business"}
        </Typography>

        <Typography variant="caption" sx={{ opacity: 0.7 }}>
          {data.category || "Business category"}
        </Typography>
      </Box>
    </Box>
  );
}


