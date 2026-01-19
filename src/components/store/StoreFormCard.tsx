import { Paper, Tabs, Tab, Box } from "@mui/material";
import { useState } from "react";
import BasicInfoTab from "../tabs/BasicInfoTab";
import HoursTab from "../tabs/HoursTab";
import LocationTab from "../tabs/LocationTab";
import ContinueButton from "./ContinueButton";

const StoreFormCard = () => {
  const [tab, setTab] = useState(0);

  return (
    <Paper sx={{ p: 4, borderRadius: 3 }}>
      <Tabs value={tab} onChange={(_, v) => setTab(v)}>
        <Tab label="Basic Info" />
        <Tab label="Hours" />
        <Tab label="Location" />
      </Tabs>

      <Box sx={{ mt: 3 }}>
        {tab === 0 && <BasicInfoTab />}
        {tab === 1 && <HoursTab />}
        {tab === 2 && <LocationTab />}
      </Box>

      <ContinueButton />
    </Paper>
  );
};

export default StoreFormCard;
