import { useState } from "react";

import {
  Box,
  Typography,
  Switch,
  Button,
  Divider,
  Checkbox,
  FormControlLabel,
  Select,
  MenuItem,
  Grid
} from "@mui/material";
import { useBusinessOnboarding } from "../../context/BusinessOnboardingContext";

/* ================= Helpers ================= */

const DAYS = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;

const facilitiesMock = [
  { id: "wifi", name: "Wi-Fi" },
  { id: "parking", name: "Parking" },
  { id: "delivery", name: "Delivery" },
  { id: "outdoor", name: "Outdoor Seating" },
  { id: "kids", name: "Kids Area" },
];


type DayKey = typeof DAYS[number];

const generateTimeOptions = () => {
  const times: string[] = [];

  for (let h = 0; h < 24; h++) {
    for (let m = 0; m < 60; m += 30) {
      const hour = h.toString().padStart(2, "0");
      const minute = m.toString().padStart(2, "0");
      times.push(`${hour}:${minute}`);
    }
  }

  return times;
};

const TIME_OPTIONS = generateTimeOptions();

/* ================= Component ================= */

export default function Step3Operations() {
  const { operations, setOperations } = useBusinessOnboarding();

  const [facilities, setFacilities] = useState<string[]>([]); //mockk


  /* ================= Handlers ================= */

  const toggleDay = (day: DayKey) => {
    setOperations({
      hours: {
        ...operations.hours,
        [day]: {
          ...operations.hours[day],
          enabled: !operations.hours[day].enabled,
        },
      },
    });
  };

  const toggle24h = (day: DayKey) => {
    setOperations({
      hours: {
        ...operations.hours,
        [day]: {
          ...operations.hours[day],
          is24h: !operations.hours[day].is24h,
          slots: [],
        },
      },
    });
  };

  const updateSlot = (
    day: DayKey,
    index: number,
    key: "from" | "to",
    value: string
  ) => {
    const updatedSlots = [...operations.hours[day].slots];
    updatedSlots[index] = {
      ...updatedSlots[index],
      [key]: value,
    };

    setOperations({
      hours: {
        ...operations.hours,
        [day]: {
          ...operations.hours[day],
          slots: updatedSlots,
        },
      },
    });
  };

  const addSlot = (day: DayKey) => {
    setOperations({
      hours: {
        ...operations.hours,
        [day]: {
          ...operations.hours[day],
          slots: [
            ...operations.hours[day].slots,
            { from: "09:00", to: "17:00" },
          ],
        },
      },
    });
  };

  const removeSlot = (day: DayKey, index: number) => {
    setOperations({
      hours: {
        ...operations.hours,
        [day]: {
          ...operations.hours[day],
          slots: operations.hours[day].slots.filter((_, i) => i !== index),
        },
      },
    });
  };

  /* ================= UI ================= */

  return (
    <Box bgcolor="#fff" p={3} borderRadius={3}>
      <Typography fontWeight={700} mb={2}>
        Operations
      </Typography>

      {/* ===== Opening Hours ===== */}
      {DAYS.map((day) => {
        const data = operations.hours[day];

        return (
          <Box
            key={day}
            mb={3}
            p={2}
            border="1px solid #E5E7EB"
            borderRadius={2}
          >
            {/* Day header */}
            <Box display="flex" justifyContent="space-between">
              <Typography textTransform="capitalize">{day}</Typography>
              <Switch
  checked={data.enabled}
  onChange={() => toggleDay(day)}
  sx={{
    '& .MuiSwitch-switchBase.Mui-checked': {
      color: '#000',
    },
    '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
      backgroundColor: '#000',
    },
  }}
/>

            </Box>

            {data.enabled && (
              <>
                {/* 24h */}
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={data.is24h}
                      onChange={() => toggle24h(day)}
                    />
                  }
                  label="Open 24 hours"
                />

                {/* Slots */}
                {!data.is24h &&
                  data.slots.map((slot, index) => (
                    <Box
                      key={index}
                      display="flex"
                      gap={2}
                      alignItems="center"
                      mt={1}
                    >
                      <Select
                        size="small"
                        value={slot.from}
                        onChange={(e) =>
                          updateSlot(day, index, "from", e.target.value)
                        }
                      >
                        {TIME_OPTIONS.map((t) => (
                          <MenuItem key={t} value={t}>
                            {t}
                          </MenuItem>
                        ))}
                      </Select>

                      <Typography>to</Typography>

                      <Select
                        size="small"
                        value={slot.to}
                        onChange={(e) =>
                          updateSlot(day, index, "to", e.target.value)
                        }
                      >
                        {TIME_OPTIONS.map((t) => (
                          <MenuItem key={t} value={t}>
                            {t}
                          </MenuItem>
                        ))}
                      </Select>

                      <Button
                        color="error"
                        onClick={() => removeSlot(day, index)}
                      >
                        Remove
                      </Button>
                    </Box>
                  ))}

                {!data.is24h && (
                  <Button sx={{ mt: 1, color: "#000" }} onClick={() => addSlot(day) } >
                    + Add time slot
                  </Button>
                )}
              </>
            )}
          </Box>
        );
      })}

      <Divider sx={{ my: 3 }} />
    
      {/* ===== Facilities ===== */}

       <Typography variant="h6" mt={4} mb={2}>
  Facilities
</Typography>

<Grid container spacing={2}>
  {facilitiesMock.map((facility) => (
    <Grid key={facility.id} size={{ xs: 12, sm: 6, md: 4 }}>
      <FormControlLabel
        control={
          <Checkbox
            checked={facilities.includes(facility.id)}
            onChange={() =>
              setFacilities((prev) =>
                prev.includes(facility.id)
                  ? prev.filter((id) => id !== facility.id)
                  : [...prev, facility.id]
              )
            }
          />
        }
        label={facility.name}
      />
    </Grid>
  ))}
</Grid>


      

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
        >
          Continue 
        </Button>
      </Box>
    </Box>
  );
}
