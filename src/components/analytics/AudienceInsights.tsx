import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
} from "@mui/material";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { AudienceAnalytics } from "../../types/analytics.types";

interface Props {
  data: AudienceAnalytics;
}

const PIE_COLORS = [
  "#6366f1", // Food
  "#3b82f6", // Shopping
  "#ec4899", // Electronics
  "#10b981", // Fashion
  "#f97316", // Entertainment
  "#14b8a6", // Sports
  "#8b5cf6", // Services
  "#f59e0b", // Healthcare
];
export default function AudienceInsights({ data }: Props) {
  return (
    <Box mt={4}>
      <Typography variant="h6" fontWeight="bold" mb={2}>
        Audience Insights
      </Typography>

      {/* Age + UserTypes */}
      <Box display="grid" gridTemplateColumns="1fr 1fr" gap={2}>
        {/* Age Distribution */}
        <Card variant="outlined" sx={{ borderRadius: 3 }}>
          <CardContent>
            <Typography fontWeight="bold">Age Distribution</Typography>
            <Typography variant="body2" color="text.secondary" mb={2}>
              Demographics of your visitors
            </Typography>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart
                data={data.ageGroups}
                layout="vertical"
              >
                <XAxis type="number" />
                <YAxis type="category" dataKey="ageRange" width={50} />
                <Tooltip />
                <Bar dataKey="count" radius={[0, 6, 6, 0]}>
                  {data.ageGroups.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* User Types */}
        <Card variant="outlined" sx={{ borderRadius: 3 }}>
          <CardContent>
            <Typography fontWeight="bold">User Types</Typography>
            <Typography variant="body2" color="text.secondary" mb={2}>
              Visitor categories breakdown
            </Typography>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={data.userTypes}
                  dataKey="count"
                  nameKey="type"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label={({ name, percent }: { name?: string; percent?: number }) =>
                   `${name ?? ''}: ${((percent ?? 0) * 100).toFixed(0)}%`}
                >
                  {data.userTypes.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </Box>

      {/* Interests */}
      <Card variant="outlined" sx={{ borderRadius: 3, mt: 2 }}>
        <CardContent>
          <Typography fontWeight="bold">Top Interests</Typography>
          <Typography variant="body2" color="text.secondary" mb={2}>
            Popular interest tags among your visitors
          </Typography>
          <Box display="flex" flexWrap="wrap" gap={1}>
  {data.interests.map((item, i) => (
    <Chip
      key={item.interest}
      label={`${item.interest} (${item.count})`}
      sx={{
        borderRadius: 2,
        bgcolor: `${PIE_COLORS[i % PIE_COLORS.length]}18`,
        color: PIE_COLORS[i % PIE_COLORS.length],
        fontWeight: "bold",
        border: `1px solid ${PIE_COLORS[i % PIE_COLORS.length]}40`,
      }}
    />
  ))}
</Box>
        </CardContent>
      </Card>
    </Box>
  );
}