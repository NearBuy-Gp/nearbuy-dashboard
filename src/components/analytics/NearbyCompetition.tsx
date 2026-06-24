import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import { NearbyCompetition as NearbyCompetitionType } from "../../types/analytics.types";

interface Props {
  data: NearbyCompetitionType;
}

const getCompetitionLevel = (total: number) => {
  if (total >= 10) return { label: "High Competition", color: "#ef4444", emoji: "🔴" };
  if (total >= 4) return { label: "Medium Competition", color: "#f97316", emoji: "🟡" };
  return { label: "Low Competition", color: "#22c55e", emoji: "🟢" };
};

export default function NearbyCompetition({ data }: Props) {
  const level = getCompetitionLevel(data.totalCompetitors);

  return (
    <Card variant="outlined" sx={{ borderRadius: 3, mt: 4 }}>
      <CardContent>
        {/* Header */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
          <Box>
            <Typography fontWeight="bold">Nearby Competition</Typography>
            <Typography variant="body2" color="text.secondary">
              Competitor analysis within {data.radius} radius
            </Typography>
          </Box>
          <Chip
  label={`${level.emoji} ${level.label} · ${data.totalCompetitors} competitors`}
  sx={{
    bgcolor: `${level.color}18`,
    color: level.color,
    fontWeight: "bold",
    borderRadius: 2,
  }}
/>
        </Box>

        {/* Table */}
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: "#f9fafb" }}>
              <TableCell><Typography variant="caption" fontWeight="bold">Business Name</Typography></TableCell>
              <TableCell><Typography variant="caption" fontWeight="bold">Distance</Typography></TableCell>
              <TableCell><Typography variant="caption" fontWeight="bold">Rating</Typography></TableCell>
              <TableCell><Typography variant="caption" fontWeight="bold">Category</Typography></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.competitors.map((competitor) => (
              <TableRow
                key={competitor._id}
                sx={{ "&:hover": { bgcolor: "#f9fafb" } }}
              >
                <TableCell>
                  <Typography variant="body2" fontWeight="medium" color="primary">
                    {competitor.name}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={`${(competitor.distance / 1000).toFixed(1)} km`}
                    size="small"
                    sx={{ borderRadius: 1 }}
                  />
                </TableCell>
                <TableCell>
                  <Box display="flex" alignItems="center" gap={0.5}>
                    <StarIcon sx={{ color: "#f97316", fontSize: 16 }} />
                    <Typography variant="body2">{competitor.rate.toFixed(1)}</Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Chip
                    label={competitor.category}
                    size="small"
                    sx={{ borderRadius: 1 }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}