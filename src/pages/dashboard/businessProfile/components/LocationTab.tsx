import {
  Card,
  CardContent,
  Typography,
  TextField,
  Box,
  IconButton,
  Button,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import MyLocationIcon from "@mui/icons-material/MyLocation";
import LocationOnIcon from "@mui/icons-material/LocationOn";

import GoogleMapPicker from "../../../../components/map/mapviev";
import { getAddressFromLatLng } from "../../../../utils/geocode";

interface Props {
  formData: any;
  setFormData: React.Dispatch<React.SetStateAction<any>>;
}

const DEFAULT_LOCATION = {
  lat: 30.0444,
  lng: 31.2357,
};

export default function LocationTab({ formData, setFormData }: Props) {
  const lat = formData.location?.coordinates?.[1] || DEFAULT_LOCATION.lat;
  const lng = formData.location?.coordinates?.[0] || DEFAULT_LOCATION.lng;

  /* ========= handlers ========= */

  const handleAddressChange = (value: string) => {
    setFormData((prev: any) => ({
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
    setFormData((prev: any) => ({
      ...prev,
      address,
      location: {
        coordinates: [lng, lat],
      },
    }));
  };

  const getCurrentLocation = async () => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      const address = await getAddressFromLatLng(lat, lng);

      setFormData((prev: any) => ({
        ...prev,
        address,
        location: {
          coordinates: [lng, lat],
        },
      }));
    });
  };

  /* ========= UI ========= */

  return (
  <Card sx={{ borderRadius: 3 }}>
    <CardContent>
      {/* HEADER */}
      <Box display="flex" alignItems="center" gap={1} mb={3}>
        <LocationOnIcon color="warning" />
        <Typography fontWeight={600} fontSize={18}>
          Store Location
        </Typography>
      </Box>

      {/* ADDRESS FIELD */}
      <Typography fontSize={13} mb={1}>
        Full Physical Address
      </Typography>

      <TextField
        fullWidth
        placeholder="Enter your address"
        value={formData.address || ""}
        onChange={(e) => handleAddressChange(e.target.value)}
        sx={{ mb: 3 }}
        InputProps={{
          endAdornment: (
            <IconButton onClick={getCurrentLocation}>
              <MyLocationIcon />
            </IconButton>
          ),
        }}
      />

      {/* MAP */}
      <Box
        sx={{
          height: 400,
          borderRadius: 3,
          overflow: "hidden",
          border: "1px solid #eee",
        }}
      >
        <GoogleMapPicker
          lat={lat}
          lng={lng}
          onSelectLocation={handleSelectLocation}
        />
      </Box>
    </CardContent>
  </Card>
);

}
