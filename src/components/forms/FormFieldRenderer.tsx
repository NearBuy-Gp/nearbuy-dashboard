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
  return (
    <Box
      sx={{
        border: "1px dashed #D0D5DD",
        borderRadius: 2,
        height: 120,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        "&:hover": {
          backgroundColor: "#FAFAFA",
        },
      }}
      onClick={() => document.getElementById(field.name)?.click()}
    >
      <CloudUploadOutlinedIcon sx={{ mb: 1, color: "#667085" }} />

      <Typography variant="body2" color="text.secondary">
        {field.label}
      </Typography>

      <input
        id={field.name}
        type="file"
        hidden
        onChange={(e) =>
          onChange?.(
            e.target.files ? Array.from(e.target.files) : []
          )
        }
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
