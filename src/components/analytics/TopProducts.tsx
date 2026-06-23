import {
  Box,
  Card,
  CardContent,
  Typography,
  Avatar,
} from "@mui/material";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import { TopProduct } from "../../types/analytics.types";

interface Props {
  data: TopProduct[];
}

const RANK_COLORS = ["#f97316", "#6b7280", "#6b7280"];

export default function TopProducts({ data }: Props) {
  return (
    <Card variant="outlined" sx={{ borderRadius: 3, mt: 4 }}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Box>
            <Box display="flex" alignItems="center" gap={1}>
              <LocalFireDepartmentIcon sx={{ color: "#f97316" }} />
              <Typography fontWeight="bold">Top Products</Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Most viewed items this period
            </Typography>
          </Box>
        </Box>

        {/* Header */}
        <Box
          display="grid"
          gridTemplateColumns="1fr 120px"
          px={2}
          mb={1}
        >
          <Typography variant="caption" color="text.secondary" fontWeight="bold">
            PRODUCT
          </Typography>
          <Typography variant="caption" color="text.secondary" fontWeight="bold" textAlign="right">
            VIEWS
          </Typography>
        </Box>

        {/* Rows */}
        {data.map((product, index) => (
          <Box
            key={product.productId}
            display="grid"
            gridTemplateColumns="1fr 120px"
            alignItems="center"
            px={2}
            py={1.5}
            sx={{
              borderTop: "1px solid",
              borderColor: "divider",
              "&:hover": { bgcolor: "#f9fafb" },
            }}
          >
            <Box display="flex" alignItems="center" gap={2}>
              <Avatar
                sx={{
                  bgcolor: RANK_COLORS[index] ?? "#6b7280",
                  width: 32,
                  height: 32,
                  fontSize: 13,
                  fontWeight: "bold",
                }}
              >
                #{index + 1}
              </Avatar>
              <Typography fontWeight="medium">{product.productName}</Typography>
            </Box>
            <Typography textAlign="right" fontWeight="bold" color="text.secondary">
              {product.totalViews.toLocaleString()} views
            </Typography>
          </Box>
        ))}
      </CardContent>
    </Card>
  );
}