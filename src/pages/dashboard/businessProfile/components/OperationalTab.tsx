import {
  Box,
  Typography,
  Divider,
  Button,
  Select,
  MenuItem,
  Checkbox,
  FormControlLabel,
  Chip,
} from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import WatchLaterOutlinedIcon from "@mui/icons-material/WatchLaterOutlined";

import { FACILITIES_CATALOG } from "../../../../config/facilitiesCatalog";
import { WorkingDay , BusinessCategory} from "../../../../types/business";

/* ================= Helpers ================= */

const DAYS: WorkingDay[] = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

const generateTimeOptions = () => {
  const times: string[] = [];
  for (let h = 0; h < 24; h++) {
    for (let m = 0; m < 60; m += 30) {
      times.push(
        `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`,
      );
    }
  }
  return times;
};

const TIME_OPTIONS = generateTimeOptions();

const getDayData = (day: WorkingDay, workingHours: any[]) =>
  workingHours.find((d) => d.day === day);

/* ================= Component ================= */

export default function OperationalTab({ formData, setFormData }: any) {
  const { workingHours = [], facilities = [], category } = formData;
  const safeCategory: BusinessCategory =
  category ?? "store";

  const facilitiesList =
  FACILITIES_CATALOG[safeCategory]?.facilities || [];

  /* ================= Handlers ================= */

  const toggleDay = (day: WorkingDay) => {
    setFormData((prev: any) => {
      const existing = getDayData(day, prev.workingHours);

      const updated = existing
        ? { ...existing, isClosed: !existing.isClosed }
        : { day, from: "09:00", to: "22:00", isClosed: false };

      return {
        ...prev,
        workingHours: existing
          ? prev.workingHours.map((d: any) =>
              d.day === day ? updated : d,
            )
          : [...prev.workingHours, updated],
      };
    });
  };

  const updateTime = (day: WorkingDay, field: "from" | "to", value: string) => {
    setFormData((prev: any) => ({
      ...prev,
      workingHours: prev.workingHours.map((d: any) =>
        d.day === day ? { ...d, [field]: value } : d,
      ),
    }));
  };

  const toggleFacility = (id: string) => {
    setFormData((prev: any) => ({
      ...prev,
      facilities: prev.facilities.includes(id)
        ? prev.facilities.filter((f: string) => f !== id)
        : [...prev.facilities, id],
    }));
  };

  /* ================= UI ================= */

  return (
    <Box maxWidth={900}>
      {/* ================= BUSINESS HOURS ================= */}

      <Box
        p={4}
        border="1px solid #E5E7EB"
        borderRadius={4}
        bgcolor="#fff"
      >
        <Box display="flex" alignItems="center" gap={1} mb={3}>
          <AccessTimeIcon sx={{ color: "#16A34A" }} />
          <Typography fontWeight={700}>BUSINESS HOURS</Typography>
        </Box>

        <Divider sx={{ mb: 3 }} />

        {DAYS.map((day) => {
          const d = getDayData(day, workingHours);
          const isClosed = d?.isClosed ?? true;

          return (
            <Box
              key={day}
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              mb={2.5}
            >
              <Typography textTransform="capitalize" fontWeight={500}>
                {day}
              </Typography>

              {/* Closed */}
              {isClosed && (
                <Box display="flex" alignItems="center" gap={2}>
                  <Chip
                    label="Closed Today"
                    sx={{
                      bgcolor: "#FEE2E2",
                      color: "#991B1B",
                      fontWeight: 500,
                    }}
                  />

                  <Button
                    size="small"
                    variant="contained"
                    sx={{
                      bgcolor: "#000",
                      textTransform: "none",
                      borderRadius: 3,
                    }}
                    onClick={() => toggleDay(day)}
                  >
                    Open Store
                  </Button>
                </Box>
              )}

              {/* Open */}
              {!isClosed && d && (
                <Box display="flex" alignItems="center" gap={2}>
                  <Select
                    size="small"
                    value={d.from}
                    onChange={(e) =>
                      updateTime(day, "from", e.target.value)
                    }
                  >
                    {TIME_OPTIONS.map((t) => (
                      <MenuItem key={t} value={t}>
                        {t}
                      </MenuItem>
                    ))}
                  </Select>

                  <WatchLaterOutlinedIcon fontSize="small" />

                  <Select
                    size="small"
                    value={d.to}
                    onChange={(e) => updateTime(day, "to", e.target.value)}
                  >
                    {TIME_OPTIONS.map((t) => (
                      <MenuItem key={t} value={t}>
                        {t}
                      </MenuItem>
                    ))}
                  </Select>

                  <Button
                    size="small"
                    variant="outlined"
                    sx={{ borderRadius: 3, textTransform: "none" }}
                    onClick={() => toggleDay(day)}
                  >
                    Close Store
                  </Button>
                </Box>
              )}
            </Box>
          );
        })}
      </Box>

      {/* ================= FACILITIES ================= */}

      <Box
        mt={4}
        p={4}
        border="1px solid #E5E7EB"
        borderRadius={4}
        bgcolor="#fff"
      >
        <Typography fontWeight={700} mb={3}>
          FACILITIES
        </Typography>

        <Divider sx={{ mb: 3 }} />

        <Box
          display="grid"
          gridTemplateColumns="repeat(auto-fill,minmax(220px,1fr))"
          gap={1}
        >
          {facilitiesList.map((f: any) => (
            <FormControlLabel
              key={f.id}
              control={
                <Checkbox
                  checked={facilities.includes(f.id)}
                  onChange={() => toggleFacility(f.id)}
                />
              }
              label={f.label}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
}
