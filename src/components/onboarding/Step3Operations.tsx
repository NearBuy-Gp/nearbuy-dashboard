import {
  Box,
  Typography,
  Switch,
  Checkbox,
  FormControlLabel,
  Select,
  MenuItem,
  Divider,
  Button,
  Grid
} from "@mui/material";
import { useBusinessOnboarding } from "../../context/BusinessOnboardingContext";
import { WorkingDay } from "../../types/business";
import { WorkingHour } from "../../context/BusinessOnboardingContext";
import { FACILITIES_CATALOG } from "../../config/facilitiesCatalog";
import { businessService } from "../../services/businessService";
import { useBusinessStepper } from "../../context/BusinessStepperContext";
import { useNavigate } from "react-router-dom";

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

const getDayData = (day: WorkingDay, workingHours: WorkingHour[]) =>
  workingHours.find((d) => d.day === day);

/* ================= Component ================= */

export default function Step3Operations() {
  const navigate = useNavigate();

  const { data, setData ,setBusinessId} = useBusinessOnboarding();
  const { goToStep } = useBusinessStepper();

  const { workingHours, facilities } = data;

  /* ================= Handlers ================= */

  const toggleDay = (day: WorkingDay) => {
    setData((prev) => {
      const existing = getDayData(day, prev.workingHours);

      const updatedDay: WorkingHour = existing
        ? { ...existing, isClosed: !existing.isClosed }
        : { day, from: "09:00", to: "22:00", isClosed: false };

      return {
        ...prev,
        workingHours: existing
          ? prev.workingHours.map((d) => (d.day === day ? updatedDay : d))
          : [...prev.workingHours, updatedDay],
      };
    });
  };


  const toggle24h = (day: WorkingDay) => {
  setData((prev) => ({
    ...prev,
    workingHours: prev.workingHours.map((d) => {
      if (d.day !== day) return d;

      const isCurrently24h = d.from === "00:00" && d.to === "23:30";
      return isCurrently24h
        ? { ...d, from: "09:00", to: "22:00" } 
        : { ...d, from: "00:00", to: "23:30" };
    }),
  }));
};


  const updateTime = (day: WorkingDay, field: "from" | "to", value: string) => {
    setData((prev) => ({
      ...prev,
      workingHours: prev.workingHours.map((d) =>
        d.day === day ? { ...d, [field]: value } : d,
      ),
    }));
  };

 const category = data.category || "store";
const facilitiesList = FACILITIES_CATALOG[category]?.facilities || [];


  const toggleFacility = (id: string) => {
    setData((prev) => ({
      ...prev,
      facilities: prev.facilities.includes(id)
        ? prev.facilities.filter((f) => f !== id)
        : [...prev.facilities, id],
    }));
  };
  //submit to backend
  const handleFinish = async () => {
    try {
     const res=  await businessService.createBusiness(data);
     const businessId = res.data.business._id;

         setBusinessId(businessId);

     
      // success → redirect / toast
       navigate(`/dashboard/${businessId}`);
    } catch (error) {
      console.error(error);
    }
  };

  /* ================= UI ================= */

  return (
    <Box bgcolor="#fff" p={3} borderRadius={3}>
      <Typography fontWeight={700} mb={2}>
        Operations
      </Typography>

      {DAYS.map((day) => {
        const d = getDayData(day, workingHours);
        const enabled = d && !d.isClosed;

        return (
          <Box
            key={day}
            mb={3}
            p={2}
            border="1px solid #E5E7EB"
            borderRadius={2}
          >
            <Box display="flex" justifyContent="space-between">
              <Typography textTransform="capitalize">{day}</Typography>
<Switch
  checked={!!enabled}
  onChange={() => toggleDay(day)}
  sx={{
    "& .MuiSwitch-switchBase.Mui-checked": {
      color: "#000", // circle when ON
    },
    "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
      backgroundColor: "#ccc", //track  ON
      opacity: 1,
    },
    "& .MuiSwitch-track": {
      backgroundColor: "#ccc", //  OFF
      opacity: 1,
    },
  }}
/>
            </Box>

            {enabled && d && (
              <>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={d.from === "00:00" && d.to === "23:30"}
                      onChange={() => toggle24h(day)}
                      sx={{
              color: 'black',
              '&.Mui-checked': { color: 'black' },
            }}
                    />
                  }
                  label="Open 24 hours"
                />

                {!(d.from === "00:00" && d.to === "23:30") && (
                  <Box display="flex" gap={2} mt={1}>
                    <Select
                      size="small"
                      value={d.from}
                      onChange={(e) => updateTime(day, "from", e.target.value)}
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
                      value={d.to}
                      onChange={(e) => updateTime(day, "to", e.target.value)}
                    >
                      {TIME_OPTIONS.map((t) => (
                        <MenuItem key={t} value={t}>
                          {t}
                        </MenuItem>
                      ))}
                    </Select>
                  </Box>
                )}
              </>
            )}
          </Box>
        );
      })}

      <Divider sx={{ my: 3 }} />

      <Typography fontWeight={600} mb={2}>
        Facilities
      </Typography>

      <Grid container spacing={2}>
  {facilitiesList.map((f) => (
    <Grid size = {{xs:6}} key={f.id}>
      <FormControlLabel
        control={
          <Checkbox
            checked={facilities.includes(f.id)}
            onChange={() => toggleFacility(f.id)}
            sx={{
              color: 'black',
              '&.Mui-checked': { color: 'black' },
            }}
          />
        }
        label={f.label}
      />
    </Grid>
  ))}
</Grid>
      <Box mt={4} display="flex" gap={2}>
        <Button
          fullWidth
          sx={{
            border: "1px solid #cbcbcb",
            color: "#000",
            textTransform: "none",
          }}
          onClick={() => goToStep(2)}
        >
          Back
        </Button>

        <Button
          fullWidth
          sx={{
            bgcolor: "#000",
            color: "#fff",
            "&:hover": { bgcolor: "#000" },
          }}
          onClick={handleFinish}
        >
          Finish
        </Button>
      </Box>
    </Box>
  );
}
