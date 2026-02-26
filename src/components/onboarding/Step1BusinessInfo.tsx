import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  TextField,
  Typography,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Divider,
} from "@mui/material";

import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import ImageIcon from "@mui/icons-material/Image";

import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

import { useEffect, useRef, useState } from "react";
import { useBusinessStepper } from "../../context/BusinessStepperContext";
import { BUSINESS_CATALOG } from "../../config/businessCatalog";
import { MAIN_ITEMS_CATALOG } from "../../config/mainItemsCatalog";
import {
  BusinessCategory,
  BusinessType,
  MainItem,
  TargetAudience,
} from "../../types/business";
import { useBusinessOnboarding } from "../../context/BusinessOnboardingContext";
import { TARGET_AUDIENCE_OPTIONS } from "../../config/targetAduienceCatalog";
import { autoGenerationService } from "../../services/autoGenerationService";
/* ========= TYPES ========= */

type CatalogItem = {
  label: string;
  value: MainItem;
};

export type SocialPlatform = "instagram" | "facebook" | "twitter" | "linkedIn";

interface SocialItem {
  platform: SocialPlatform;
  url: string;
}

/* ========= ICON MAP ========= */

const ICONS: Record<SocialPlatform, React.ReactNode> = {
  instagram: <InstagramIcon />,
  facebook: <FacebookIcon />,
  twitter: <TwitterIcon />,
  linkedIn: <LinkedInIcon />,
};

export default function Step1BusinessInfo() {
  const { completeStep } = useBusinessStepper();

  const { data, setData } = useBusinessOnboarding();

  /* ========= BUSINESS INFO STATE ========= */

  // Logo
  const fileRef = useRef<HTMLInputElement | null>(null);
  const logo = data.images[0] ?? null;

  // Target audience
  const [customAudience, setCustomAudience] = useState("");

  // Items
  const [customItem, setCustomItem] = useState("");

  // Description & tags
  const hasValidMainItems =
    data.mainItems.length > 0 &&
    (!data.mainItems.includes(MainItem.OTHERS) ||
      data.mainItemsOthers.length > 0);

  const hasValidTargetAudience =
    data.targetAudience.length > 0 &&
    (!data.targetAudience.includes(TargetAudience.OTHERS) ||
      data.targetAudienceOther.length > 0);

  const canGenerate =
    !!data.name &&
    !!data.category &&
    !!data.type &&
    hasValidMainItems &&
    hasValidTargetAudience;

  //SOCIAL STATE
  const [draft, setDraft] = useState<SocialItem>({
    platform: "instagram",
    url: "",
  });

  const [errors, setErrors] = useState<{
    name?: string;
    category?: string;
    type?: string;
  }>({});

  /* ========= HELPERS ========= */

  const toggleChip = (
    value: string,
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>,
  ) => {
    setList((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value],
    );
  };

  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    try {
      setIsGenerating(true);

      const res = await autoGenerationService.generateBusiness(data);

      setData((prev) => ({
        ...prev,
        description: res.data.description,
        tags: res.data.tags,
      }));
    } catch (e) {
      console.error("Auto generation failed", e);
    } finally {
      setIsGenerating(false);
    }
  };

  const availableItems = data.category ? MAIN_ITEMS_CATALOG[data.category] : [];

  /* ========= SOCIAL HANDLERS ========= */

  const socialsList = Object.entries(data.social || {}).map(
    ([platform, url]) => ({
      platform: platform as SocialPlatform,
      url,
    }),
  );

  const addSocial = () => {
    if (!draft.platform || !draft.url) return;

    setData((prev) => ({
      ...prev,
      social: {
        ...prev.social,
        [draft.platform]: draft.url,
      },
    }));

    setDraft({ platform: "instagram", url: "" });
  };

  const removeSocial = (platform: SocialPlatform) => {
    setData((prev) => {
      const updated = { ...prev.social };
      delete updated[platform];

      return {
        ...prev,
        social: updated,
      };
    });
  };

  /* ========= SUBMIT ========= */

  const handleContinue = () => {
    const isValid = validateStep1();
    if (!isValid) return;

    completeStep(1);
  };

  const validateStep1 = () => {
    const newErrors: typeof errors = {};

    if (!data.name.trim()) {
      newErrors.name = "Business name is required";
    }

    if (!data.category) {
      newErrors.category = "Category is required";
    }

    if (!data.type) {
      newErrors.type = "Sub category is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  /* ========= UI ========= */

  return (
    <Card variant="outlined" sx={{ borderRadius: 2 }}>
      <CardContent sx={{ p: 4 }}>
        {/* ================= Business Information ================= */}
        <Typography fontWeight={600}>Business Information</Typography>
        <Typography variant="caption" color="text.secondary">
          Tell us about your business to get started
        </Typography>

        {/* Logo + Name */}
        <Grid container spacing={2} mt={3}>
          {/* Logo */}
          <Grid size={{ xs: 12, sm: 3 }}>
            <Box>
              <Box
                onClick={() => !logo && fileRef.current?.click()}
                sx={{
                  height: 96,
                  width: "100%",
                  border: "1px dashed #E5E7EB",
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: logo ? "default" : "pointer",
                  bgcolor: "#FAFAFA",
                  overflow: "hidden",
                }}
              >
                {logo ? (
                  <img
                    src={URL.createObjectURL(logo)}
                    alt="logo"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <Box textAlign="center">
                    <ImageIcon sx={{ color: "#9CA3AF", mb: 0.5 }} />
                    <Typography fontSize={12} color="text.secondary">
                      Upload logo
                    </Typography>
                  </Box>
                )}
              </Box>

              {/* Remove option */}
              {logo && (
                <Typography
                  onClick={() =>
                    setData((prev) => ({
                      ...prev,
                      images: [],
                    }))
                  }
                  fontSize={12}
                  color="error"
                  textAlign="center"
                  sx={{
                    mt: 1,
                    cursor: "pointer",
                    textDecoration: "underline",
                  }}
                >
                  Remove logo
                </Typography>
              )}

              <input
                hidden
                type="file"
                accept="image/*"
                ref={fileRef}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;

                  setData((prev) => ({
                    ...prev,
                    images: [file],
                  }));
                }}
              />
            </Box>
          </Grid>

          {/* Business Name */}
          <Grid size={{ xs: 12, sm: 9 }}>
            <TextField
              value={data.name}
              onChange={(e) => {
                setData((prev) => ({ ...prev, name: e.target.value }));

                // clear error while typing
                if (errors.name) {
                  setErrors((prev) => ({ ...prev, name: undefined }));
                }
              }}
              fullWidth
              label="Business Name *"
              error={!!errors.name}
              helperText={errors.name}
              InputProps={{
                sx: {
                  borderRadius: "10px",
                  height: 50,
                },
              }}
            />
          </Grid>
        </Grid>

        {/* Category */}
        <Grid container spacing={2} mt={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              select
              fullWidth
              label="Category *"
              value={data.category}
              error={!!errors.category}
              helperText={errors.category}
              onChange={(e) => {
                const selectedCategory = e.target.value as BusinessCategory;

                setData((prev) => ({
                  ...prev,
                  category: selectedCategory,
                  type: "", // reset subCategory (type)
                }));

                setErrors((prev) => ({
                  ...prev,
                  category: undefined,
                  type: undefined,
                }));
              }}
            >
              {Object.entries(BUSINESS_CATALOG).map(([key, value]) => (
                <MenuItem key={key} value={key}>
                  {value.label}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              select
              fullWidth
              label="Sub Category *"
              value={data.type}
              disabled={!data.category}
              error={!!errors.type}
              helperText={errors.type}
              onChange={(e) => {
                setData((prev) => ({
                  ...prev,
                  type: e.target.value,
                }));

                if (errors.type) {
                  setErrors((prev) => ({ ...prev, type: undefined }));
                }
              }}
            >
              {data.category &&
                BUSINESS_CATALOG[data.category].subCategories.map((sub) => (
                  <MenuItem key={sub.id} value={sub.id}>
                    {sub.label}
                  </MenuItem>
                ))}
            </TextField>
          </Grid>
        </Grid>

        {/* Target Audience */}
        <Box mt={3}>
          <Typography fontWeight={500} mb={1}>
            Target Audience (Optional)
          </Typography>

          {TARGET_AUDIENCE_OPTIONS.map((item) => {
            const selected = data.targetAudience.includes(item.value);

            return (
              <Chip
                key={item.value}
                label={item.label}
                onClick={() =>
                  setData((prev) => ({
                    ...prev,
                    targetAudience: selected
                      ? prev.targetAudience.filter((x) => x !== item.value)
                      : [...prev.targetAudience, item.value],
                  }))
                }
                sx={{
                  mr: 1,
                  mt: 1,
                  border: "0.5px solid black",
                  bgcolor: selected ? "black" : "white",
                  borderRadius: "10px",
                  height: 25,
                  color: selected ? "white" : "black",
                  "&:hover": {
                    bgcolor: selected ? "black" : "#f5f5f5",
                  },
                }}
              />
            );
          })}

          {/* ===== Custom Audience ===== */}
          <Box mt={2} display="flex" gap={1}>
            <TextField
              size="small"
              placeholder="Add custom audience..."
              InputProps={{ sx: { borderRadius: "10px", height: 48 } }}
              value={customAudience}
              onChange={(e) => setCustomAudience(e.target.value)}
              fullWidth
            />

            <IconButton
              onClick={() => {
                const value = customAudience.trim();
                if (!value) return;

                setData((prev) => ({
                  ...prev,

                  // enum
                  targetAudience: prev.targetAudience.includes(
                    TargetAudience.OTHERS,
                  )
                    ? prev.targetAudience
                    : [...prev.targetAudience, TargetAudience.OTHERS],

                  // custom text
                  targetAudienceOther: prev.targetAudienceOther.includes(value)
                    ? prev.targetAudienceOther
                    : [...prev.targetAudienceOther, value],
                }));

                setCustomAudience("");
              }}
            >
              <AddIcon />
            </IconButton>
          </Box>
        </Box>

        {/* ===== Main Items ===== */}

        <Box mt={4}>
          <Typography fontWeight={500}>Main Items</Typography>

          {availableItems.map((item) => {
            const selected = data.mainItems.includes(item.value);

            return (
              <Chip
                key={item.value}
                label={item.label}
                onClick={() =>
                  setData((prev) => ({
                    ...prev,
                    mainItems: selected
                      ? prev.mainItems.filter((x) => x !== item.value)
                      : [...prev.mainItems, item.value],
                  }))
                }
                sx={{
                  mr: 1,
                  mt: 1,
                  border: "0.5px solid black",
                  bgcolor: selected ? "black" : "white",
                  borderRadius: "10px",
                  height: 25,
                  color: selected ? "white" : "black",
                }}
              />
            );
          })}

          {/* ===== Custom Item ===== */}
          <Box mt={2} display="flex" gap={1}>
            <TextField
              size="small"
              InputProps={{ sx: { borderRadius: "10px", height: 48 } }}
              placeholder="Add custom item..."
              fullWidth
              value={customItem}
              onChange={(e) => setCustomItem(e.target.value)}
            />

            <IconButton
              onClick={() => {
                const value = customItem.trim();
                if (!value) return;

                setData((prev) => ({
                  ...prev,

                  mainItems: prev.mainItems.includes(MainItem.OTHERS)
                    ? prev.mainItems
                    : [...prev.mainItems, MainItem.OTHERS],

                  mainItemsOthers: prev.mainItemsOthers.includes(value)
                    ? prev.mainItemsOthers
                    : [...prev.mainItemsOthers, value],
                }));

                setCustomItem("");
              }}
            >
              <AddIcon />
            </IconButton>
          </Box>
        </Box>

        <Grid container spacing={2} mt={3}>
          {/* ================= Description ================= */}
          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Description (Optional)"
              placeholder="Auto-generated description will appear here"
              InputProps={{
                sx: { borderRadius: "12px" },
              }}
              value={data.description}
              onChange={(e) =>
                setData((prev) => ({
                  ...prev,
                  description: e.target.value,
                }))
              }
            />
          </Grid>

          {/* ================= Generated Tags ================= */}
          {data.tags.length > 0 && (
            <Grid size={{ xs: 12 }}>
              <Typography fontSize={13} mb={1} color="text.secondary">
                Generated Tags
              </Typography>

              <Box display="flex" flexWrap="wrap" gap={1}>
                {data.tags.map((tag, index) => (
                  <Chip
                    key={index}
                    label={tag}
                    onDelete={() =>
                      setData((prev) => ({
                        ...prev,
                        tags: prev.tags.filter((t) => t !== tag),
                      }))
                    }
                    sx={{
        borderRadius: "10px",
        bgcolor: "#fff",          
        color: "#000",            
        border: "1px solid #000", 
        "& .MuiChip-deleteIcon": {
          color: "#000",          
        },
        "&:hover": {
          bgcolor: "#f5f5f5",     
        },
      }}
                  />
                ))}
              </Box>
            </Grid>
          )}

          {/* ================= Generate Button ================= */}
          <Grid size={{ xs: 12 }}>
            <Box display="flex" alignItems="center" gap={2}>
              <Button
                size="small"
                disabled={!canGenerate || isGenerating}
                onClick={handleGenerate}
                startIcon={<AutoAwesomeIcon sx={{ fontSize: 16 }} />}
                sx={{
                  bgcolor: "black",
                  color: "white",
                  borderRadius: "10px",
                  height: 36,
                  px: 3,
                  fontSize: 13,
                  textTransform: "none",
                  "&:hover": {
                    bgcolor: "#222",
                  },
                  "&:disabled": {
                    bgcolor: "#E5E7EB",
                    color: "#9CA3AF",
                  },
                }}
              >
                {isGenerating ? "Generating..." : "Generate"}
              </Button>

              {!canGenerate && (
                <Typography fontSize={12} color="error">
                  Please complete all above fields to enable auto-generated
                  description
                </Typography>
              )}
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4 }} />

        {/* ================= Contact Information ================= */}
        <Box mt={5}>
          <Typography fontWeight={600} mb={2}>
            Contact Information
          </Typography>

          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Phone Number (Optional)"
                value={data.phone || ""}
                onChange={(e) =>
                  setData((prev) => ({
                    ...prev,
                    phone: e.target.value,
                  }))
                }
                InputProps={{ sx: { borderRadius: "10px", height: 48 } }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="WhatsApp (Optional)"
                value={data.whatsappNumber || ""}
                onChange={(e) =>
                  setData((prev) => ({
                    ...prev,
                    whatsappNumber: e.target.value,
                  }))
                }
                InputProps={{ sx: { borderRadius: "10px", height: 48 } }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Email (Optional)"
                value={data.email || ""}
                onChange={(e) =>
                  setData((prev) => ({
                    ...prev,
                    email: e.target.value,
                  }))
                }
                InputProps={{ sx: { borderRadius: "10px", height: 48 } }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                label="Website Url (Optional)"
                value={data.website || ""}
                onChange={(e) =>
                  setData((prev) => ({
                    ...prev,
                    website: e.target.value,
                  }))
                }
                InputProps={{ sx: { borderRadius: "10px", height: 48 } }}
              />
            </Grid>
          </Grid>
        </Box>

        {/* ================= Social Media ================= */}
        <Box mt={5}>
          <Typography fontWeight={600} mb={2}>
            Social Media
          </Typography>

          {socialsList.map((item) => (
            <Box
              key={item.platform}
              display="flex"
              alignItems="center"
              gap={1}
              px={2}
              py={1}
              mb={1}
              bgcolor="#f5f5f5"
              borderRadius={1}
            >
              {ICONS[item.platform]}
              <Typography sx={{ flexGrow: 1 }}>{item.url}</Typography>
              <IconButton onClick={() => removeSocial(item.platform)}>
                <CloseIcon fontSize="small" />
              </IconButton>
            </Box>
          ))}

          <Grid container spacing={1} alignItems="center">
            <Grid size={{ xs: 12, sm: 4 }}>
              <FormControl fullWidth size="small">
                <InputLabel>Platform</InputLabel>
                <Select
                  label="Platform"
                  sx={{ borderRadius: "10px", height: 48 }}
                  value={draft.platform}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      platform: e.target.value as SocialPlatform,
                    })
                  }
                >
                  <MenuItem value="instagram">Instagram</MenuItem>
                  <MenuItem value="facebook">Facebook</MenuItem>
                  <MenuItem value="twitter">Twitter</MenuItem>
                  <MenuItem value="linkedin">LinkedIn</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid size={{ xs: 12, sm: 7 }}>
              <TextField
                size="small"
                fullWidth
                placeholder="Profile URL"
                InputProps={{ sx: { borderRadius: "10px", height: 50 } }}
                value={draft.url}
                onChange={(e) => setDraft({ ...draft, url: e.target.value })}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 1 }}>
              <IconButton onClick={addSocial}>
                <AddIcon />
              </IconButton>
            </Grid>
          </Grid>
        </Box>

        {/* ================= ACTION ================= */}
        <Button
          fullWidth
          sx={{
            mt: 4,
            bgcolor: "black",
            color: "white",
            borderRadius: "10px",
            height: 50,
          }}
          onClick={handleContinue}
        >
          Continue to Location
        </Button>
      </CardContent>
    </Card>
  );
}
