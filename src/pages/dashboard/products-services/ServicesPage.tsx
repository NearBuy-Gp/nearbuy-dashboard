import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  Chip,
  Grid,
  Skeleton,
} from "@mui/material";
import { useState, useEffect } from "react";
import DesignServicesOutlinedIcon from "@mui/icons-material/DesignServicesOutlined";
import AddIcon from "@mui/icons-material/Add";
import ItemDialog from "./ItemDialog";
import EditOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import { useParams } from "react-router-dom";
import { getBusinessItems } from "../../../services/ItemsService";

export default function ServicesPage() {
  const { businessId } = useParams();

  const [dialogOpen, setDialogOpen] = useState(false);
const [dialogMode, setDialogMode] = useState<"add" | "edit">("add");
const [selectedItem, setSelectedItem] = useState<any | null>(null);
  const [services, setServices] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // ===== fetch services =====
  const fetchServices = async () => {
    if (!businessId) return;

    try {
      setIsLoading(true);

      const response = await getBusinessItems(businessId);
      setServices(response.items || []);
    } catch (err) {
      console.error("Failed to load services", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, [businessId]);

  return (
    <Box>
      {/* ===== Header ===== */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography fontSize={22} fontWeight={600}>
            Services
          </Typography>

          <Typography fontSize={14} color="text.secondary">
            Manage your services
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          sx={{ bgcolor: "#000", px: 3, borderRadius: 2 }}
          onClick={() => {
  setDialogMode("add");
  setSelectedItem(null);
  setDialogOpen(true);
}}
        >
          Add Service
        </Button>

        <ItemDialog
  open={dialogOpen}
  mode={dialogMode}
  item={selectedItem || undefined}
  onClose={() => {
    setDialogOpen(false);
    setSelectedItem(null);
    fetchServices(); // refresh after add/edit/delete
  }}
/>
      </Box>

      {/* ===== Stats ===== */}
      <Box display="flex" gap={2} mb={4}>
        <Card sx={{ flex: 1, borderRadius: 3 }}>
          <CardContent>
            <Typography fontSize={13} color="text.secondary">
              Total Services
            </Typography>

            <Typography fontSize={26} fontWeight={600}>
              {services.length}
            </Typography>
          </CardContent>
        </Card>
      </Box>

      {/* ===== Services Grid ===== */}
      {isLoading ? (
        <Grid container spacing={3}>
          {[1, 2, 3].map((i) => (
            <Grid key={i} size={{ xs: 12, sm: 6, md: 4 }}>
              <Skeleton variant="rectangular" height={240} />
            </Grid>
          ))}
        </Grid>
      ) : services.length === 0 ? (
        <Box
          p={6}
          textAlign="center"
          border="1px dashed #e2e8f0"
          borderRadius={3}
          bgcolor="#fff"
        >
          <DesignServicesOutlinedIcon sx={{ fontSize: 48, color: "#cbd5e1" }} />

          <Typography fontWeight={600}>No services found</Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {services.map((service) => (
          <Grid key={service._id} size={{ xs: 12, sm: 6, md: 4 }}>
  <Card
    onClick={() => {
      setDialogMode("edit");
      setSelectedItem(service);
      setDialogOpen(true);
    }}
    sx={{
      borderRadius: 3,
      position: "relative",
      overflow: "hidden",
      cursor: "pointer",
      transition: "all 0.3s ease",
      "&:hover": {
        transform: "translateY(-4px)",
        boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
      },
      "&:hover .overlay": {
        opacity: 1,
      },
    }}
  >
    {/* 🔥 Overlay */}
    <Box
      className="overlay"
      sx={{
        position: "absolute",
        inset: 0,
        bgcolor: "rgba(0,0,0,0.45)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: 0,
        transition: "opacity 0.3s ease",
        zIndex: 2,
      }}
    >
      <Box
  sx={{
    width: 60,
    height: 60,
    borderRadius: "50%",
    bgcolor: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
  }}
>
  <EditOutlinedIcon sx={{ fontSize: 30, color: "#000" }} />
</Box>
    </Box>

    <CardContent sx={{ position: "relative", zIndex: 1 }}>
      <Box
        sx={{
          height: 160,
          bgcolor: "#f1f5f9",
          borderRadius: 2,
          mb: 2,
        }}
      />

      <Typography fontWeight={600}>
        {service.name}
      </Typography>

      <Typography color="text.secondary" fontSize={14}>
        {service.description}
      </Typography>

      <Typography fontWeight={600} mt={1}>
        {service.price} EGP
      </Typography>

      <Chip
        label={service.isAvailable ? "Available" : "Unavailable"}
        color={service.isAvailable ? "success" : "default"}
        size="small"
        sx={{ mt: 1 }}
      />
    </CardContent>
  </Card>
</Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}