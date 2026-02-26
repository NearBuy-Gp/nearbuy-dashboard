import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
} from "@mui/material";
import { useBusinessOnboarding } from "../../context/BusinessOnboardingContext";

const metrics = [
  { title: "Total Views", value: "1,234", change: "+12.5%", color: "success" },
  { title: "Saves", value: "89", change: "+8.2%", color: "success" },
  { title: "AR Views", value: "456", change: "+15.7%", color: "success" },
  { title: "Engagement", value: "67%", change: "-2.1%", color: "error" },
];

export default function AnalyticsOverview() {
  const { data } = useBusinessOnboarding();

  return (
    <Box>
      {/* Header */}
      <Typography variant="h5" mb={1}>
        Analytics Overview
      </Typography>
      <Typography color="text.secondary" mb={3}>
        Track your business performance and customer engagement
      </Typography>

      {/* Welcome Card */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" mb={1}>
            🚀 Welcome to NearBuy Analytics!
          </Typography>

          <Typography variant="body2" color="text.secondary" mb={2}>
            Your store is now live! Below you’ll see demo analytics data.
          </Typography>

          <Box display="flex" gap={1} flexWrap="wrap">
            {data.name && <Chip label="Profile Complete" />}
            {data.images.length > 0 && <Chip label="Images Added" />}
            {data.workingHours.length > 0 && <Chip label="Working Hours Set" />}
          </Box>
        </CardContent>
      </Card>

      {/* Metrics */}
      <Grid container spacing={2} mb={3}>
        {metrics.map((item) => (
          <Grid size={{ xs: 12, md: 3 }} key={item.title}>
            <Card>
              <CardContent>
                <Typography variant="body2" color="text.secondary">
                  {item.title}
                </Typography>
                <Typography variant="h5" mt={1}>
                  {item.value}
                </Typography>
                <Typography variant="caption" color={`${item.color}.main`}>
                  {item.change} vs last week
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* ===== INSIGHTS ===== */}
      <Stack spacing={2} mt={4}>
        {data.images.length === 0 && (
          <Card>
            <CardContent>
              <Box display="flex" gap={2}>
                <Typography fontSize={22}>📸</Typography>

                <Box>
                  <Typography fontWeight={600}>Add business images</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Businesses with images get up to 35% more profile views
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        )}

        {!data.phone && !data.whatsappNumber && (
          <Card>
            <CardContent>
              <Box display="flex" gap={2}>
                <Typography fontSize={22}>📞</Typography>

                <Box>
                  <Typography fontWeight={600}>Add contact number</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Let customers reach you via phone or WhatsApp easily
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        )}

        {Object.keys(data.social).length === 0 && (
          <Card>
            <CardContent>
              <Box display="flex" gap={2}>
                <Typography fontSize={22}>🌐</Typography>

                <Box>
                  <Typography fontWeight={600}>
                    Add social media links
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Social profiles increase trust and brand credibility
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        )}
      </Stack>
    </Box>
  );
}
