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
  Divider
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
import {
  getCategories,
  getSubCategories,
} from "../../services/categoryService";

import{getMainItems} from "../../services/mainItemsService"
/* ========= TYPES ========= */

type SocialPlatform = "instagram" | "facebook" | "twitter" | "linkedin";

interface SocialItem {
  platform: SocialPlatform;
  url: string;
}

type Category = {
  id: string;
  name: string;
};

/* ========= ICON MAP ========= */

const ICONS: Record<SocialPlatform, React.ReactNode> = {
  instagram: <InstagramIcon />,
  facebook: <FacebookIcon />,
  twitter: <TwitterIcon />,
  linkedin: <LinkedInIcon />,
};

const TARGET_AUDIENCE = [
  "Families",
  "Students",
  "Professionals",
  "Seniors",
  "Athletes",
  "Kids",
];

export default function Step1BusinessInfo() {
  const { completeStep } = useBusinessStepper();

  /* ========= BUSINESS INFO STATE ========= */

  // Logo
  const [logo, setLogo] = useState<File | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);


  // Categories
  const [categories, setCategories] = useState<Category[]>([]);
  const [category, setCategory] = useState<string>("");

  const [subCategories, setSubCategories] = useState<Category[]>([]);
  const [subCategory, setSubCategory] = useState<string>("");

  const [loadingCategories, setLoadingCategories] = useState(false);
  const [loadingSubCategories, setLoadingSubCategories] = useState(false);

  // Target audience
  const [audience, setAudience] = useState<string[]>([]);
  const [customAudience, setCustomAudience] = useState("");

  // Items
 const [categoryId, setCategoryId] = useState<string>("");
 const [availableItems, setAvailableItems] = useState<string[]>([]);
 const [items, setItems] = useState<string[]>([]);
 const [customItem, setCustomItem] = useState<string>("");

  // Description & tags
  const [description, setDescription] = useState("");
const [tagsInput, setTagsInput] = useState("");


  /* ========= SOCIAL STATE ========= */

  const [socials, setSocials] = useState<SocialItem[]>([]);
  const [draft, setDraft] = useState<SocialItem>({
    platform: "instagram",
    url: "",
  });

  /* ========= EFFECTS ========= */

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoadingCategories(true);
        const data = await getCategories();
        setCategories(data);
      } catch (error) {
        console.error("Failed to load categories", error);
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoadingCategories(true);
        const data = await getCategories();
        setCategories(data);
      } catch (error) {
        console.error("Failed to load categories", error);
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
  if (!categoryId) {
    setAvailableItems([]);
    setItems([]);
    return;
  }

  getMainItems(categoryId)
    .then(data => {
      setAvailableItems(data); // array of strings
      setItems([]); // reset selected
    })
    .catch(console.error);
}, [categoryId]);

  /* ========= HELPERS ========= */

  const toggleChip = (
  value: string,
  list: string[],
  setList: React.Dispatch<React.SetStateAction<string[]>>
) => {
  setList(prev =>
    prev.includes(value)
      ? prev.filter(v => v !== value)
      : [...prev, value]
  );
};


  const generateDescription = () => {
  setDescription("A cozy local business offering high quality services.");
}; //mock until connect to real model

const generateTags = () => {
  setTagsInput("Local, Popular, Trusted");
};//mock until connect to real model


  /* ========= SOCIAL HANDLERS ========= */

  const addSocial = () => {
    if (!draft.url) return;
    setSocials((prev) => [...prev, draft]);
    setDraft({ ...draft, url: "" });
  };

  const removeSocial = (index: number) => {
    setSocials((prev) => prev.filter((_, i) => i !== index));
  };

  /* ========= SUBMIT ========= */

  const handleContinue = () => {
    completeStep(1);
  };

  /* ========= UI ========= */

  return (
      <Card variant="outlined" sx={{borderRadius: 2}}>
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
          onClick={() => setLogo(null)}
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
        onChange={(e) =>
          e.target.files && setLogo(e.target.files[0])
        }
      />
    </Box>
  </Grid>

  {/* Business Name */}
  <Grid size={{ xs: 12, sm: 9 }}>
    <TextField
      fullWidth
      label="Business Name *"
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
                InputProps={{sx: {borderRadius: "10px", height: 50,}, }}
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                disabled={loadingCategories}
              >
                {categories.map((cat) => (
                  <MenuItem key={cat.id} value={cat.id}>
                    {cat.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                select
                fullWidth
                label="Sub Category *"
                InputProps={{sx: {borderRadius: "10px", height: 50,}, }}
                value={subCategory}
                onChange={(e) => setSubCategory(e.target.value)}
                disabled={!category || loadingSubCategories}
              >
                {subCategories.map((sub) => (
                  <MenuItem key={sub.id} value={sub.id}>
                    {sub.name}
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

  
    {TARGET_AUDIENCE.map((a) => {
      const selected = audience.includes(a);

      return (
        <Chip
          key={a}
          label={a}
          onClick={() => toggleChip(a, audience, setAudience)}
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

    <Box mt={2} display="flex" gap={1}>
      <TextField
        size="small"
        placeholder="Add custom audience..."
        InputProps={{sx: {borderRadius: "10px", height: 48,}, }}
        value={customAudience}
        onChange={(e) => setCustomAudience(e.target.value)}
        fullWidth
      />
      <IconButton
        onClick={() => {
          if (customAudience) {
            setAudience([...audience, customAudience]);
            setCustomAudience("");
          }
        }}
      >
        <AddIcon />
      </IconButton>
    </Box>
  </Box>


          {/* ===== Main Items ===== */}
          <Box mt={4}>
            <Typography fontWeight={500}>Main Items</Typography>

              {availableItems.map(i => {
                const selected = items.includes(i);
                return (
                  <Chip
                    key={i}
                    label={i}
                    onClick={() => toggleChip(i, items, setItems)}
                    sx={{
                      mr: 1,
                      mt: 1,
                        borderRadius: "10px",
                        height: 48,
                      bgcolor: selected ? "black" : "white",
                      color: selected ? "white" : "black",
                      border: "1px solid black",
                    }}
                  />
                );
              })}

              <Box mt={2} display="flex" gap={1}>
                <TextField
                  size="small"
                  placeholder="Add custom item..."
                  InputProps={{sx: {borderRadius: "10px", height: 48,}, }}
                  fullWidth
                  value={customItem}
                  onChange={e => setCustomItem(e.target.value)}
                />
                <IconButton
                  onClick={() => {
                    if (!customItem) return;
                    setItems([...items, customItem]);
                    setCustomItem("");
                  }}
                >
                  <AddIcon />
                </IconButton>
              </Box>
            </Box>



         <Grid container spacing={2} mt={3}>
  {/* ================= Description ================= */}
  <Grid size={{ xs: 12, md: 6 }}>
    <TextField
      fullWidth
      multiline
      rows={3}
      InputProps={{sx: {borderRadius: "10px", height: 70,}, }}
      label="Description (Optional)"
      value={description}
      onChange={(e) => setDescription(e.target.value)}
    />

    <Button
  size="small"
  onClick={generateTags}
  startIcon={<AutoAwesomeIcon sx={{ fontSize: 16 }} />}
  sx={{
    mt: 1,
    bgcolor: "black",
    color: "white",
    borderRadius: "10px",
    height: 32,
    px: 2,
    fontSize: 12,
    textTransform: "none",
    "&:hover": {
      bgcolor: "#222",
    },
  }}
>
  Generate
</Button>

  </Grid>

  {/* ================= Tags ================= */}
  <Grid size={{ xs: 12, md: 6 }}>
    <TextField
      fullWidth
      multiline
      rows={3}
      label="Tags "
      placeholder="Local, Popular, Trusted"
     InputProps={{sx: {borderRadius: "10px", height: 70}}}
      value={tagsInput}
      onChange={(e) => setTagsInput(e.target.value)}
    />

    <Button
  size="small"
  onClick={generateTags}
  startIcon={<AutoAwesomeIcon sx={{ fontSize: 16 }} />}
  sx={{
    mt: 1,
    bgcolor: "black",
    color: "white",
    borderRadius: "10px",
    height: 32,
    px: 2,
    fontSize: 12,
    textTransform: "none",
    "&:hover": {
      bgcolor: "#222",
    },
  }}
>
  Generate
</Button>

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
                <TextField fullWidth label="Phone Number (Optional)"  InputProps={{sx: {borderRadius: "10px", height: 48,}, }}
/>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth label="WhatsApp (Optional) "  InputProps={{sx: {borderRadius: "10px", height: 48,}, }}
 />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField fullWidth label="Email (Optional)"  InputProps={{sx: {borderRadius: "10px", height: 48,}, }}
 />
              </Grid>
            </Grid>
          </Box>

          {/* ================= Social Media ================= */}
          <Box mt={5}>
            <Typography fontWeight={600} mb={2}>
              Social Media
            </Typography>

            {socials.map((item, index) => (
              <Box
                key={index}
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
                <IconButton onClick={() => removeSocial(index)}>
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
                    sx={{  borderRadius: "10px",height: 48,}}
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
                  InputProps={{sx: {borderRadius: "10px", height: 50,}, }}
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
            sx={{ mt: 4, bgcolor: "black", color: "white" , borderRadius: "10px",height: 50, }}
            onClick={handleContinue}
          >
            Continue to Location
          </Button>
        </CardContent>
      </Card>
  );
}
