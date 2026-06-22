import { Grid, Button, Box } from "@mui/material";
import { useState, useEffect, useMemo } from "react";
import { FormField } from "../../forms/types";
import FormFieldRenderer from "./FormFieldRenderer";

interface Props {
  schema: FormField[];
  onSubmit: (data: any) => void;
  initialValues?: Record<string, any>;
  submitLabel?: string;
  extraActions?: React.ReactNode;
  hideSubmit?: boolean;
}

/* ===========================
   Build initial values from schema
=========================== */

const buildInitialValues = (schema: FormField[]) => {
  const values: Record<string, any> = {};

  schema.forEach((field) => {
    if (field.defaultValue !== undefined) {
      values[field.name] = field.defaultValue;
      return;
    }

    switch (field.type) {
      case "switch":
      case "checkbox":
        values[field.name] = false;
        break;

      case "multiselect":
      case "tags":
        values[field.name] = [];
        break;

      case "number":
        values[field.name] = "";
        break;

      default:
        values[field.name] = "";
    }
  });

  return values;
};

export default function DynamicForm({
  schema,
  onSubmit,
  initialValues,
  submitLabel,
   extraActions,
   hideSubmit,
}: Props) {
  /* ===========================
     Memo base values from schema
  =========================== */

  const baseValues = useMemo(() => {
    return buildInitialValues(schema);
  }, [schema]);

  /* ===========================
     State
  =========================== */

  const [formData, setFormData] = useState<Record<string, any>>({
    ...baseValues,
    ...initialValues,
  });

  /* ===========================
     Reset form if schema OR initialValues changes
  =========================== */

  useEffect(() => {
    setFormData({
      ...buildInitialValues(schema),
      ...initialValues,
    });
  }, [schema, initialValues]);

  /* ===========================
     Handlers
  =========================== */

const handleChange = (name: string, value: any) => {
  setFormData((prev) => {
    const updated = {
      ...prev,
      [name]: value,
    };

    // 🔥 دي أهم حاجة
    onSubmit?.(updated);

    return updated;
  });
};

  /* ===========================
     Render
  =========================== */

  if (!schema) return null;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(formData);
      }}
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        width: "100%",
      }}
    >
      <Grid
        container
        spacing={2}
        sx={{
          width: "100%",
          m: 0,
          flex: 1,
        }}
      >
        {schema.map((field) => {
          const value =
            formData[field.name] ??
            (field.type === "multiselect" || field.type === "tags"
              ? []
              : field.type === "switch" || field.type === "checkbox"
              ? false
              : "");

          return (
            <Grid
              key={field.name}
              size={{
                xs: 12,
                md: field.grid ?? 12,
              }}
            >
              <FormFieldRenderer
                field={field}
                value={value}
                onChange={(value) => handleChange(field.name, value)}
              />
            </Grid>
          );
        })}
      </Grid>
{!hideSubmit && (
  <Box
  mt={3}
  display="flex"
  justifyContent="space-between"
  alignItems="center"
>
  <Box>
    {extraActions}
  </Box>

  <Button
    type="submit"
    variant="contained"
    sx={{
      borderRadius: 3,
      height: 44,
      px: 4,
      backgroundColor: "#000",
      boxShadow: "0 4px 10px rgba(0,0,0,0.25)",
      "&:hover": {
        backgroundColor: "#111",
      },
      textTransform: "none",
    }}
  >
    {submitLabel || "SAVE"}
  </Button>
</Box>
)}
    </form>
  );
}