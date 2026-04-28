import {
  Card,
  CardContent,
  Typography,
  TextField,
  Avatar,
  Button,
  MenuItem,
  Box,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import PhotoCamera from "@mui/icons-material/PhotoCamera";
import { BusinessType, BusinessCategory } from "../../../../types/business";
import { BUSINESS_CATALOG } from "../../../../config/businessCatalog"; 
import { useState } from "react";
import {uploadBusinessImage} from "../../../../services/uploadBusinessService"

interface Props {
  formData: any;
  setFormData: React.Dispatch<React.SetStateAction<any>>;
}

export default function GeneralTab({ formData, setFormData }: Props) {
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  /* ---------- HANDLERS ---------- */


  const handleCategoryChange = (category: BusinessCategory) => {
  setFormData((prev: any) => ({
    ...prev,
    category,
    type: "", 
  }));
};

  const handleChange = (field: string, value: any) => {
    setFormData((prev: any) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSocialChange = (field: string, value: string) => {
    setFormData((prev: any) => ({
      ...prev,
      social: {
        ...prev.social,
        [field]: value,
      },
    }));
  };

 const handleLogoUpload = async (
  e: React.ChangeEvent<HTMLInputElement>
) => {
  const file = e.target.files?.[0];
  if (!file) return;

  try {
    const res = await uploadBusinessImage(file);

    setFormData((prev: any) => ({
      ...prev,
      images: [res.url], 
    }));

    setLogoPreview(res.url); 
  } catch (err) {
    console.error("Logo upload failed", err);
  }
};

  /* ---------- OPTIONS ---------- */

  const categoryOptions: BusinessCategory[] = [
    "store",
    "restaurant",
    "clinic",
    "gym",
    "service",
  ];

  const typeOptions =
  formData.category
    ? BUSINESS_CATALOG[formData.category as BusinessCategory]?.subCategories || []
    : [];

  /* ---------- UI ---------- */

  return (
  <Grid container spacing={3}>
    {/* ===== ROW 1 ===== */}

    {/* LOGO — LEFT */}
    <Grid size={{ xs: 12, md: 4 }}>
      <Card
        sx={{
          borderRadius: 3,
          textAlign: "center",
          p: 4,
          height: 360,
        }}
      >
        <Typography fontWeight={600} fontSize={18} mb={3}>
          Business Logo
        </Typography>

        <Avatar
  src={
    logoPreview ||
    formData.images?.[0] ||
    ""
  }
  sx={{
    width: 140,
    height: 140,
    mx: "auto",
    mb: 3,
  }}
/>

        <input
          hidden
          type="file"
          accept="image/*"
          id="logo-upload"
          onChange={handleLogoUpload}
        />

        <label htmlFor="logo-upload">
          <Button
            variant="contained"
            component="span"
            startIcon={<PhotoCamera />}
            sx={{
              borderRadius: 2,
              textTransform: "none",
              bgcolor: "black",
              color: "white",
            }}
          >
            Change Logo
          </Button>
        </label>
      </Card>
    </Grid>

    {/* BASIC INFO — RIGHT */}
    <Grid size={{ xs: 12, md: 8 }}>
      <Card sx={{ borderRadius: 3 }}>
        <CardContent>
          <Typography fontWeight={600} fontSize={18} mb={3}>
            Basic Information
          </Typography>

          <Grid container spacing={2}>
            <Grid size={{ xs: 12 }}>
              <TextField
                label="Business Name"
                fullWidth
                value={formData.name || ""}
                onChange={(e) => handleChange("name", e.target.value)}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <TextField
                label="Description"
                fullWidth
                multiline
                rows={4}
                value={formData.description || ""}
                onChange={(e) =>
                  handleChange("description", e.target.value)
                }
              />
            </Grid>

            <Grid size={{ xs: 6 }}>
  <TextField
    select
    label="Category"
    fullWidth
    value={formData.category || ""}
    onChange={(e) =>
      handleCategoryChange(e.target.value as BusinessCategory)
    }
  >
    {categoryOptions.map((cat) => (
      <MenuItem key={cat} value={cat}>
        {cat}
      </MenuItem>
    ))}
  </TextField>
</Grid>

<Grid size={{ xs: 6 }}>
  <TextField
    select
    label="Type"
    fullWidth
    value={formData.type || ""}
    disabled={!formData.category}
    onChange={(e) => handleChange("type", e.target.value)}
  >
    {typeOptions.map((type) => (
      <MenuItem key={type.id} value={type.id}>
        {type.label}
      </MenuItem>
    ))}
  </TextField>
</Grid>
          </Grid>
        </CardContent>
      </Card>
    </Grid>

    {/* ===== ROW 2 ===== */}

    {/* CONTACT — FULL WIDTH */}
    <Grid size={{ xs: 12 }}>
      <Card sx={{ borderRadius: 3 }}>
        <CardContent>
          <Typography fontWeight={600} fontSize={18} mb={3}>
            Contact & Links
          </Typography>

          <Grid container spacing={2}>
            <Grid size={{ xs: 6 }}>
              <TextField
                label="Phone Number"
                fullWidth
                value={formData.phone || ""}
                onChange={(e) =>
                  handleChange("phone", e.target.value)
                }
              />
            </Grid>

            <Grid size={{ xs: 6 }}>
              <TextField
                label="Email Address"
                fullWidth
                value={formData.email || ""}
                onChange={(e) =>
                  handleChange("email", e.target.value)
                }
              />
            </Grid>

            <Grid size={{ xs: 6 }}>
              <TextField
                label="Website"
                fullWidth
                value={formData.website || ""}
                onChange={(e) =>
                  handleChange("website", e.target.value)
                }
              />
            </Grid>

            <Grid size={{ xs: 6 }}>
              <TextField
                label="WhatsApp Number"
                fullWidth
                value={formData.whatsappNumber || ""}
                onChange={(e) =>
                  handleChange("whatsappNumber", e.target.value)
                }
              />
            </Grid>

            <Grid size={{ xs: 4 }}>
              <TextField
                label="Facebook"
                fullWidth
                value={formData.social?.facebook || ""}
                onChange={(e) =>
                  handleSocialChange("facebook", e.target.value)
                }
              />
            </Grid>

            <Grid size={{ xs: 4 }}>
              <TextField
                label="Instagram"
                fullWidth
                value={formData.social?.instagram || ""}
                onChange={(e) =>
                  handleSocialChange("instagram", e.target.value)
                }
              />
            </Grid>

            <Grid size={{ xs: 4 }}>
              <TextField
                label="Twitter"
                fullWidth
                value={formData.social?.twitter || ""}
                onChange={(e) =>
                  handleSocialChange("twitter", e.target.value)
                }
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Grid>
  </Grid>
);

}
