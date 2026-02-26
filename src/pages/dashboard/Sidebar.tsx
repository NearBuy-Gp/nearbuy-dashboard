import {
  Box,
  List,
  ListItemButton,
  ListItemText,
  Typography,
} from "@mui/material";
import { useBusinessOnboarding } from "../../context/BusinessOnboardingContext";
import { NavLink, useParams } from "react-router-dom"; 
import LogoutIcon from "@mui/icons-material/Logout";
import { useNavigate } from "react-router-dom";


export default function Sidebar() {
  const { data } = useBusinessOnboarding();
 const navigate = useNavigate();
const { businessId } = useParams();

  const isProductBusiness =
    data.category === "store" || data.category === "restaurant";

  const navItems = [
    {
      label: "Overview",
      path: `/dashboard/${businessId}/analytics`,
    },
    {
      label: isProductBusiness ? "Products" : "Services",
      path: `/dashboard/${businessId}/products`,
    },
    {
      label: "Business Profile",
      path: `/dashboard/${businessId}/profile`,
    },
  ]; 

  const handleLogout = () => {
  localStorage.removeItem("accesstoken"); 
  navigate("/");
};

  return (
    <Box
      sx={{
        width: 300,
        height: "100vh",
        position: "sticky",
        top: 0,

        bgcolor: "#000",
        color: "#fff",
        p: 2,
      }}
    >
      <Box
    sx={{
      borderBottom: "1px solid rgba(255,255,255,0.1)",
      pb: 2,
      mt: 2,
      mb:1,
    }}
  >
    <Typography fontWeight={600}>
      {data.name || "Your Business"}
    </Typography>

    <Typography variant="caption" sx={{ opacity: 0.7 }}>
      {data.category || "Business category"}
    </Typography>
  </Box>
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

      <Box
  sx={{
    position: "absolute",
    bottom: 24,
    left: 16,
    right: 16,
  }}
>
  {/* Business Info */}
  

  {/* Logout Button */}
  <ListItemButton
    onClick={handleLogout}
    sx={{
      borderRadius: 2,
      color: "#fff",
"&:hover": {
  bgcolor: "rgba(255,255,255,0.1)",
},
    }}
  >
    <LogoutIcon sx={{ mr: 1 }} />
    <ListItemText primary="Logout" />
  </ListItemButton>
</Box>
    </Box>
  );
}
