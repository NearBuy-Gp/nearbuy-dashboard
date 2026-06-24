import { Box, Card, CardContent, Typography } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ShowChartIcon from "@mui/icons-material/ShowChart";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import StarIcon from "@mui/icons-material/Star";
import { ProfileVisits } from "../../types/analytics.types";

interface Props {
  data: ProfileVisits;
  rate: number;
}

const cards = (data: ProfileVisits, rate: number) => [
  {
    label: "Total Profile Visits",
    value: data.totalVisits.toLocaleString(),
    icon: <VisibilityIcon />,
    color: "#3b82f6",
    bg: "#eff6ff",
  },
  {
    label: "Today's Visits",
    value: data.todayVisits.toLocaleString(),
    icon: <ShowChartIcon />,
    color: "#8b5cf6",
    bg: "#f5f3ff",
  },
  {
    label: "This Week Visits",
    value: data.thisWeekVisits.toLocaleString(),
    icon: <TrendingUpIcon />,
    color: "#ec4899",
    bg: "#fdf2f8",
  },
  {
    label: "Average Rating",
    value: rate.toFixed(1),
    icon: <StarIcon />,
    color: "#f97316",
    bg: "#fff7ed",
  },
];

export default function ProfileVisitsCards({ data,rate }: Props) {
  return (
    <Box display="grid" gridTemplateColumns="repeat(4, 1fr)" gap={2}>
      {cards(data, rate).map((card) => (
        <Card key={card.label} variant="outlined" sx={{ borderRadius: 3 }}>
          <CardContent sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <Box>
              <Typography variant="body2" color="text.secondary">
                {card.label}
              </Typography>
              <Typography variant="h4" fontWeight="bold" mt={1}>
                {card.value}
              </Typography>
            </Box>
            <Box
              sx={{
                bgcolor: card.bg,
                color: card.color,
                borderRadius: 2,
                p: 1,
                display: "flex",
              }}
            >
              {card.icon}
            </Box>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}