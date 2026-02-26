import React from "react";
import { Box, Chip, Typography } from "@mui/material";

interface Option {
  label: string;
  value: string;
}

interface Props {
  label: string;
  options?: Option[];
  value?: string[];
  onChange?: (values: string[]) => void;
}

export default function MultiSelectChips({
  label,
  options = [],
  value = [],
  onChange,
}: Props) {
  const toggleValue = (val: string) => {
    const newValues = value.includes(val)
      ? value.filter((v) => v !== val)
      : [...value, val];

    onChange?.(newValues);
  };

  return (
    <Box>
      <Typography
        variant="caption"
        sx={{ mb: 0.5, display: "block", color: "text.secondary" }}
      >
        {label}
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 1,
          backgroundColor: "#fff",
        }}
      >
        {options.map((item) => {
          const selected = value.includes(item.value);

          return (
            <Chip
              key={item.value}
              label={item.label}
              onClick={() => toggleValue(item.value)}
              sx={{
                border: "0.5px solid black",
                bgcolor: selected ? "black" : "white",
                borderRadius: "10px",
                height: 25,
                px: 1,
                color: selected ? "white" : "black",
                fontSize: 12,
                "&:hover": {
                  bgcolor: selected ? "black" : "#f5f5f5",
                },
              }}
            />
          );
        })}
      </Box>
    </Box>
  );
}
