import { TextField, Chip, Box } from "@mui/material";
import { useState } from "react";

interface Props {
  label: string;
  value: string[];
  onChange: (value: string[]) => void;
}

export default function TagsInput({ label, value = [], onChange }: Props) {
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (!input.trim()) return;

    if (!value.includes(input.trim())) {
      onChange([...value, input.trim()]);
    }

    setInput("");
  };

  const handleDelete = (tag: string) => {
    onChange(value.filter((v) => v !== tag));
  };

  return (
    <Box>
      <TextField
        fullWidth
        label={label}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            handleAdd();
          }
        }}
        placeholder="Type and press Enter"
      />

      <Box mt={1} display="flex" gap={1} flexWrap="wrap">
        {value.map((tag) => (
          <Chip key={tag} label={tag} onDelete={() => handleDelete(tag)} />
        ))}
      </Box>
    </Box>
  );
}