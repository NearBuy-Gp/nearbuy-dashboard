import { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  IconButton,
  Grid,
} from "@mui/material";
import MyLocationIcon from "@mui/icons-material/MyLocation";

import GoogleMapPicker from "../map/mapviev";
import { getAddressFromLatLng } from "../../utils/geocode";
import { useBusinessOnboarding } from "../../context/BusinessOnboardingContext";
import { useBusinessStepper } from "../../context/BusinessStepperContext";

const DEFAULT_LOCATION = {
  lat: 30.0444,
  lng: 31.2357,
};

export default function Step2Location() {
  const { completeStep } = useBusinessStepper();
  const { data, setData } = useBusinessOnboarding();
  const { goToStep } = useBusinessStepper();
  

  const [isEditing, setIsEditing] = useState(true);

  const [errors, setErrors] = useState<{
    address?: string;
  }>({});

  const lat = data.location.coordinates[1] || DEFAULT_LOCATION.lat;
  const lng = data.location.coordinates[0] || DEFAULT_LOCATION.lng;

  /* ========= Handlers ========= */

  const handleAddressChange = (value: string) => {
    setData((prev) => ({
      ...prev,
      address: value,
    }));
  };

  const handleSelectLocation = ({
    lat,
    lng,
    address,
  }: {
    lat: number;
    lng: number;
    address: string;
  }) => {
    setData((prev) => ({
      ...prev,
      address,
      location: {
        coordinates: [lng, lat],
      },
    }));

    // clear address error once location is selected
    if (errors.address) {
      setErrors((prev) => ({ ...prev, address: undefined }));
    }
  };

  const getCurrentLocation = async () => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      const address = await getAddressFromLatLng(lat, lng);

      setData((prev) => ({
        ...prev,
        address,
        location: {
          coordinates: [lng, lat],
        },
      }));
    });
  };

  const validateStep2 = () => {
    const newErrors: typeof errors = {};

    // Address text
    if (!data.address?.trim()) {
      newErrors.address = "Address is required";
    }

    // Location coordinates
    if (
      !data.location ||
      !data.location.coordinates ||
      data.location.coordinates.length !== 2 ||
      !data.location.coordinates[0] ||
      !data.location.coordinates[1]
    ) {
      newErrors.address = "Please select a location from the map";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleContinue = () => {
    const isValid = validateStep2();
    if (!isValid) return;

    completeStep(2);
  };

  /* ========= UI ========= */

  return (
    <Box bgcolor="#fff" p={3} borderRadius={3}>
      <Typography fontWeight={700} mb={0.5}>
        Business Location
      </Typography>

      <Typography fontSize={13} color="text.secondary" mb={3}>
        Add your main business address to help customers find you
      </Typography>

      {/* ===== View Mode ===== */}
      {!isEditing && (
        <>
          <TextField fullWidth value={data.address} disabled sx={{ mb: 2 }} />

          <Button
            size="small"
            sx={{
              border: "1px solid #cbcbcb",
              color: "#000",
              textTransform: "none",
            }}
            onClick={() => setIsEditing(true)}
          >
            Edit Location
          </Button>
        </>
      )}

      {/* ===== Edit Mode ===== */}
      {isEditing && (
        <>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                label="Address *"
                value={data.address}
                error={!!errors.address}
                helperText={errors.address}
                onChange={(e) => {
                  handleAddressChange(e.target.value);

                  // clear error once user starts typing
                  if (errors.address) {
                    setErrors((prev) => ({ ...prev, address: undefined }));
                  }
                }}
                InputProps={{
                  endAdornment: (
                    <IconButton onClick={getCurrentLocation}>
                      <MyLocationIcon />
                    </IconButton>
                  ),
                }}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <GoogleMapPicker
                lat={lat}
                lng={lng}
                onSelectLocation={handleSelectLocation}
              />
            </Grid>
          </Grid>

          <Box mt={2}>
            <Button
              size="small"
              sx={{
                border: "1px solid #cbcbcb",
                color: "#000",
                textTransform: "none",
              }}
              onClick={() => setIsEditing(false)}
            >
              Done
            </Button>
          </Box>
        </>
      )}

      {/* ===== Footer ===== */}
      <Box mt={4} display="flex" gap={2}>
        <Button
          fullWidth
          sx={{
            border: "1px solid #cbcbcb",
            color: "#000",
            textTransform: "none",
          }}
          onClick={() => goToStep(1)}
        >
          Back
        </Button>

        <Button
          fullWidth
          sx={{
            bgcolor: "#000",
            color: "#fff",
            "&:hover": { bgcolor: "#000" },
            textTransform: "none",
          }}
          onClick={handleContinue}
        >
          Continue to Operations
        </Button>
      </Box>
    </Box>
  );
}
