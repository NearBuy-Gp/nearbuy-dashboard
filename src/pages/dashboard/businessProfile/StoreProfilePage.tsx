import { useState, useEffect } from "react";
import { Box, Tabs, Tab, Button, Typography } from "@mui/material";
import { useBusinessOnboarding } from "../../../context/BusinessOnboardingContext";
import GeneralTab from "./components/GeneralTab";
import LocationTab from "./components/LocationTab";
import OperationalTab from "./components/OperationalTab";
import { updateBusiness } from "../../../services/businessService";

export default function StoreProfilePage() {
  const { data, setData } = useBusinessOnboarding();

  const [tab, setTab] = useState(0);
  const [formData, setFormData] = useState(data);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
  if (!data) return;

  setFormData({
    ...data,
    id: data.id || data._id, 
  });
}, [data]);

  const handleSave = async () => {
  const businessId = formData.id || formData._id;
  if (!businessId) return;

  try {
    setLoading(true);

    let payload: any = {
      name: formData.name,
      description: formData.description,
      tags: formData.tags || [],
      type: formData.type,
      category: formData.category,

      phone: formData.phone,
      email: formData.email,
      website: formData.website,
      whatsappNumber: formData.whatsappNumber,

      address: formData.address,

      location: formData.location?.coordinates
        ? { coordinates: formData.location.coordinates }
        : undefined,

      workingHours: formData.workingHours || [],
      mainItems: formData.mainItems || [],
      facilities: formData.facilities || [],
      targetAudience: formData.targetAudience || [],
      images: formData.images || [],

      social: formData.social
        ? {
            facebook: formData.social.facebook || "",
            instagram: formData.social.instagram || "",
            tiktok: formData.social.tiktok || "",
            twitter: formData.social.twitter || "",
            linkedIn: formData.social.linkedIn || "",
          }
        : undefined,
    };

    // ✅ remove undefined keys
    payload = Object.fromEntries(
      Object.entries(payload).filter(([_, v]) => v !== undefined)
    );

    console.log("Sending payload:", payload);

    await updateBusiness(businessId, payload);

    setData(formData);
  } catch (err) {
    console.error(err);
  } finally {
    setLoading(false);
  }
};

  return (
    <Box p={3}>
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Box>
          <Typography variant="h5" fontWeight={600}>
            Store Profile
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage your business identity across NearBuy
          </Typography>
        </Box>

        <Button
          variant="contained"
          sx={{ bgcolor: "black", borderRadius: 3 }}
          onClick={handleSave}
          disabled={loading}
        >
          {loading ? "Saving..." : "Save Changes"}
        </Button>
      </Box>

      <Tabs
  value={tab}
  onChange={(_, newValue) => setTab(newValue)}
  TabIndicatorProps={{ style: { display: "none" } }} // remove underline
  sx={{
    mt: 3,
    bgcolor: "#f3f3f3",
    borderRadius: 3,
    p: 0.5,
    minHeight: "auto",
    width: "fit-content",

    "& .MuiTabs-flexContainer": {
      gap: 1,
    },

    "& .MuiTab-root": {
      textTransform: "none",
      fontWeight: 500,
      color: "#777",
      borderRadius: 2,
      minHeight: "40px",
      px: 3,
      transition: "0.2s",
    },

    "& .Mui-selected": {
      bgcolor: "#fff",
      color: "#000",
      boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
    },
  }}
>
  <Tab label="General" />
  <Tab label="Location" />
  <Tab label="Operational" />
</Tabs>

      <Box mt={4}>
        {tab === 0 && (
          <GeneralTab formData={formData} setFormData={setFormData} />
        )}
        {tab === 1 && (
          <LocationTab formData={formData} setFormData={setFormData} />
        )}
        {tab === 2 && (
          <OperationalTab formData={formData} setFormData={setFormData} />
        )}
      </Box>
    </Box>
  );
}
