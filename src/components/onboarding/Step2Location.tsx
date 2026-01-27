import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Chip,
  IconButton,
  Divider,
  Grid,
} from "@mui/material";
import MyLocationIcon from "@mui/icons-material/MyLocation";
import EditIcon from "@mui/icons-material/Edit";
import CloseIcon from "@mui/icons-material/Close";
import StarBorderIcon from "@mui/icons-material/StarBorder";

import GoogleMapPicker from "../map/mapviev";
import { getAddressFromLatLng } from "../../utils/geocode";
import { useBusinessOnboarding } from "../../context/BusinessOnboardingContext";
import { useBusinessStepper } from "../../context/BusinessStepperContext";


/* ========= Types ========= */

type BranchUI = {
  id: number;
  isEditing: boolean;
};

const DEFAULT_LOCATION = {
  lat: 30.0444,
  lng: 31.2357,
};

/* ========= Component ========= */

export default function Step2Location() {

  const { completeStep } = useBusinessStepper();

  const { location, setLocation } = useBusinessOnboarding();
  const branches = location.branches;

  /* ========= UI-only State ========= */
  const [uiState, setUiState] = useState<BranchUI[]>([]);

  /* ========= Sync UI state with branches ========= */
  useEffect(() => {
    if (!branches.length) return;

    setUiState((prev) => {
      const existingIds = prev.map((u) => u.id);

      const missing = branches
        .filter((b) => !existingIds.includes(b.id))
        .map((b) => ({
          id: b.id,
          isEditing: true
        }));

      return [...prev, ...missing];
    });
  }, [branches]);

  /* ========= Helpers ========= */

  const updateBranch = (id: number, data: any) => {
    setLocation({
      branches: branches.map((b) =>
        b.id === id ? { ...b, ...data } : b,
      ),
    });
  };

  const updateUI = (id: number, data: Partial<BranchUI>) => {
    setUiState((prev) =>
      prev.map((u) => (u.id === id ? { ...u, ...data } : u)),
    );
  };

  const addBranch = () => {
    const newBranch = {
      id: Date.now(),
      address: "",
      lat: DEFAULT_LOCATION.lat,
      lng: DEFAULT_LOCATION.lng,
      isMain: false,
    };

    setLocation({
  branches: [
    ...branches,
    newBranch,
  ],
});


    setUiState((prev) => [
      ...prev.map((u) => ({
        ...u,
        isEditing: false,
      })),
      {
        id: newBranch.id,
        isEditing: true,
      },
    ]);
  };

  const setAsMain = (id: number) => {
    setLocation({
      branches: branches.map((b) => ({
        ...b,
        isMain: b.id === id,
      })),
    });
  };

  const removeBranch = (id: number) => {
    setLocation({
      branches: branches.filter((b) => b.id !== id),
    });

    setUiState((prev) => prev.filter((u) => u.id !== id));
  };

  const getCurrentLocation = (id: number) => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;

      const address = await getAddressFromLatLng(lat, lng);

      updateBranch(id, { lat, lng, address });
    });
  };

  const handleContinue = () => {
    completeStep(2);
  };


  /* ========= UI ========= */
 

  return (
    <Box bgcolor="#fff" p={3} borderRadius={3}>
      <Typography fontWeight={700} mb={0.5}>
        Location & Branches
      </Typography>
      <Typography fontSize={13} color="text.secondary" mb={3}>
        Add your business location(s) to help customers find you
      </Typography>

      {branches.map((branch, index) => {
        const branchUI = uiState.find((u) => u.id === branch.id);
        const mapLat = branch.lat ?? DEFAULT_LOCATION.lat;
        const mapLng = branch.lng ?? DEFAULT_LOCATION.lng;
        return (
          <Box
            key={branch.id}
            mb={3}
            p={2}
            border="1px solid"
            borderColor={branch.isMain ? "#2B7FFF" : "#E5E7EB"}
            borderRadius={2}
          >
            {/* ===== Header ===== */}
            <Box display="flex" justifyContent="space-between" mb={2}>
              <Box display="flex" gap={1} alignItems="center">
                <Typography fontWeight={600}>
                  Branch {index + 1}
                </Typography>

                {branch.isMain && (
                  <Chip
                    size="small"
                    variant="outlined"
                    icon={<StarBorderIcon />}
                    label="Main Branch"
                    sx={{
                      bgcolor: "#2B7FFF",
                      color: "#fff",
                      borderColor: "#fff",
                      "& .MuiChip-icon": { color: "#fff" },
                    }}
                  />
                )}
              </Box>

              {!branch.isMain && (
                <Box display="flex" gap={1}>
                  <Button
                    size="small"
                    sx={{ color: "#000", textTransform: "none" }}
                    onClick={() => setAsMain(branch.id)}
                  >
                    Set as Main
                  </Button>
                  <IconButton onClick={() => removeBranch(branch.id)}>
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </Box>
              )}
            </Box>

            {/* ===== View Mode ===== */}
            {!branchUI?.isEditing && (
              <>
                <TextField
                  fullWidth
                  value={branch.address}
                  disabled
                  sx={{ mb: 1 }}
                />

                <Button
                  size="small"
                  startIcon={<EditIcon />}
                  sx={{
                    border: "1px solid #cbcbcb",
                    color: "#000",
                    textTransform: "none",
                  }}
                  onClick={() =>
                    updateUI(branch.id, {
                      isEditing: true,
                    })
                  }
                >
                  Edit Location
                </Button>
              </>
            )}

            {/* ===== Edit Mode ===== */}
            {branchUI?.isEditing && (
              <>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      label="Address *"
                      value={branch.address}
                      onChange={(e) =>
                        updateBranch(branch.id, {
                          address: e.target.value,
                        })
                      }
                      InputProps={{
                        endAdornment: (
                          <IconButton
                            onClick={() => getCurrentLocation(branch.id)}
                          >
                            <MyLocationIcon />
                          </IconButton>
                        ),
                      }}
                    />
                  </Grid>

                  {branchUI.isEditing && (
                      <Grid size={{ xs: 12 }}>
                        <GoogleMapPicker
                          lat={mapLat}
                          lng={mapLng}
                          onSelectLocation={({ lat, lng, address }) =>
                            updateBranch(branch.id, {
                              lat,
                              lng,
                              address,
                            })
                          }
                        />
                      </Grid>
                    )}
                </Grid>

                <Box mt={2}>
                  <Button
                    size="small"
                    sx={{
                      border: "1px solid #cbcbcb",
                      color: "#000",
                      textTransform: "none",
                    }}
                    onClick={() =>
                      updateUI(branch.id, {
                        isEditing: false,
                      })
                    }
                  >
                    Done
                  </Button>
                </Box>
              </>
            )}
          </Box>
        );
      })}

      <Divider sx={{ my: 2 }} />

      <Button
        fullWidth
        sx={{
          border: "1px solid #cbcbcb",
          color: "#000",
          textTransform: "none",
        }}
        onClick={addBranch}
      >
        + Add Another Branch
      </Button>

      {/* ===== Footer ===== */}
      <Box mt={3} display="flex" gap={2}>
        <Button
          fullWidth
          sx={{
            border: "1px solid #cbcbcb",
            color: "#000",
            textTransform: "none",
          }}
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
