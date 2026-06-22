import {
  TextField,
  MenuItem,
  Switch,
  FormControlLabel,
  Box,
  Typography,
} from "@mui/material";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import { FormField } from "../../forms/types";
import MultiSelectChips from "./MultiSelectChips";
import TagsInput from "./TagsInput";
import {uploadItemImage} from "../../services/uploadItemService"

interface Props {
  field: FormField;
  value?: any;
  onChange?: (value: any) => void;
}

const commonInputSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 2,
    height: 48,
    backgroundColor: "#fff",
  },
};

export default function FormFieldRenderer({
  field,
  value,
  onChange,
}: Props) {
  switch (field.type) {
    case "text":
    case "number":
      return (
        <TextField
          fullWidth
          type={field.type}
          label={field.label}
          placeholder={field.placeholder}
          required={field.required}
          sx={commonInputSx}
          value={value ?? ""}
          onChange={(e) => onChange?.(e.target.value)}
        />
      );

    case "textarea":
      return (
        <TextField
          fullWidth
          multiline
          minRows={4}
          label={field.label}
          placeholder={field.placeholder}
          value={value ?? ""}
          onChange={(e) => onChange?.(e.target.value)}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: 2,
            },
          }}
        />
      );

    case "select":
      return (
        <TextField
          select
          fullWidth
          label={field.label}
          sx={commonInputSx}
          value={value ?? ""}
          onChange={(e) => onChange?.(e.target.value)}
        >
          {field.options?.map((opt) => (
            <MenuItem key={opt.value} value={opt.value}>
              {opt.label}
            </MenuItem>
          ))}
        </TextField>
      );

    case "switch":
      return (
        <FormControlLabel
          sx={{
            border: "1px solid #E0E0E0",
            borderRadius: 2,
            px: 2,
            height: 48,
            width: "100%",
            justifyContent: "space-between",
            margin: 0,
            
          }}
          label={field.label}
          labelPlacement="start"
          control={
            <Switch
  checked={value ?? false}
  onChange={(e) => onChange?.(e.target.checked)}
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
          }
        />
      );

 case "image":
  const imageUrl = value?.[0]; // لأنك مخزنة images: string[]

  return (
    <Box>
      <Box
        sx={{
          border: "1px dashed #D0D5DD",
          borderRadius: 2,
          height: 120,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          overflow: "hidden",
          position: "relative",
        }}
        onClick={() => document.getElementById(field.name)?.click()}
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt="item"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        ) : (
          <>
            <CloudUploadOutlinedIcon sx={{ mb: 1, color: "#667085" }} />
            <Typography variant="body2" color="text.secondary">
              {field.label}
            </Typography>
          </>
        )}
      </Box>

      <input
        id={field.name}
        type="file"
        hidden
        accept="image/*"
        onChange={async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;

          const res = await uploadItemImage(file);
          onChange?.([res.url]);
        }}
      />
    </Box>
  );

    case "multiselect":
      return (
        <MultiSelectChips
          label={field.label}
          options={field.options}
          value={value ?? []}
          onChange={(val) => onChange?.(val)}
        />
      );
      case "tags":
  return (
    <TagsInput
      label={field.label}
      value={value ?? []}
      onChange={(val) => onChange?.(val)}
    />
  );

    default:
      return null;
  }
}
