import { Grid, TextField } from "@mui/material";

const BasicInfoTab = () => {
  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12, sm: 6 }}>
        <TextField fullWidth label="Store Name" />
      </Grid>

      <Grid size={{ xs: 12, sm: 6 }}>
        <TextField fullWidth label="Category" />
      </Grid>

      <Grid size={{ xs: 12, sm: 6 }}>
        <TextField fullWidth label="Email" />
      </Grid>

      <Grid size={{ xs: 12, sm: 6 }}>
        <TextField fullWidth label="Phone" />
      </Grid>

      <Grid size={12}>
        <TextField
          fullWidth
          multiline
          rows={3}
          label="Description"
        />
      </Grid>
    </Grid>
  );
};

export default BasicInfoTab;
