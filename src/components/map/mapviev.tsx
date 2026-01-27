import { Box } from "@mui/material";
import { useCallback } from "react";
import { GoogleMap, Marker, useJsApiLoader } from "@react-google-maps/api";
import { GOOGLE_MAP_LIBRARIES } from "../../googleMapsLoader";
import { getAddressFromLatLng } from "../../utils/geocode";


/* ========= Types ========= */

type GoogleMapPickerProps = {
  lat: number;
  lng: number;
  onSelectLocation: (data: {
    lat: number;
    lng: number;
    address: string;
  }) => void;
};

/* ========= Constants ========= */

const containerStyle = {
  width: "100%",
  height: "300px",
};



/* ========= Component ========= */

export default function GoogleMapPicker({
  lat,
  lng,
  onSelectLocation,
}: GoogleMapPickerProps) {
  const { isLoaded } = useJsApiLoader({
    id: "script-loader",
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY!,
    libraries: GOOGLE_MAP_LIBRARIES,
  });

  const handleSelect = useCallback(
    async (newLat: number, newLng: number) => {
      const address = await getAddressFromLatLng(newLat, newLng);

      onSelectLocation({
        lat: newLat,
        lng: newLng,
        address,
      });
    },
    [onSelectLocation]
  );

  if (!isLoaded) {
    return (
      <Box
        height={220}
        borderRadius={2}
        bgcolor="#F3F4F6"
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        Loading map...
      </Box>
    );
  }

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={{ lat, lng }}
      zoom={15}
      onClick={(e) => {
        if (!e.latLng) return;
        handleSelect(e.latLng.lat(), e.latLng.lng());
      }}
      options={{
        disableDefaultUI: true,
        zoomControl: true,
      }}
    >
      <Marker
        position={{ lat, lng }}
        draggable
        onDragEnd={(e) => {
          if (!e.latLng) return;
          handleSelect(e.latLng.lat(), e.latLng.lng());
        }}
      />
    </GoogleMap>
  );
}
