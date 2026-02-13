import { Grid, Button, Box } from "@mui/material";
import { useState } from "react";
import { FormField } from "../../forms/types";
import FormFieldRenderer from "./FormFieldRenderer";

interface Props {
  schema: FormField[];
  onSubmit: (data: any) => void;
}

export default function DynamicForm({ schema, onSubmit }: Props) {
  const [formData, setFormData] = useState<Record<string, any>>({});

  const handleChange = (name: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
          console.log("SUBMIT CLICKED", formData);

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
        {schema.map((field) => (
          <Grid
            key={field.name}
            size={{
              xs: 12,
              md: field.grid ?? 12,
            }}
          >
            <FormFieldRenderer
              field={field}
              value={formData[field.name]}
              onChange={(value) =>
                handleChange(field.name, value)
              }
            />
          </Grid>
        ))}
      </Grid>

      <Box mt={3}>
        <Button
          type="submit"
          variant="contained"
          sx={{
            mt: 2,
            alignSelf: "flex-start",
            borderRadius: 3,
            height: 44,
            px: 4,
            backgroundColor: "#000",
            boxShadow: "0 4px 10px rgba(0,0,0,0.25)",
            "&:hover": {
              backgroundColor: "#111",
            },
          }}
        >
          ADD ITEM
        </Button>
      </Box>
    </form>
  );
}
