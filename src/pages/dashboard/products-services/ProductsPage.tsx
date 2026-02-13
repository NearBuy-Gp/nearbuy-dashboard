import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
  InputAdornment,
  Chip,
} from "@mui/material";
import { useState } from "react";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import MonetizationOnOutlinedIcon from "@mui/icons-material/MonetizationOnOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import AddIcon from "@mui/icons-material/Add";
import AddItemDialog from "./AddItemDialog";


export default function ProductsPage() {

  const [open, setOpen] = useState(false);
  
  const products: any[] = []; // later from API

  return (
    <Box>
      {/* ===== Header ===== */}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
      >
        <Box>
          <Typography fontSize={22} fontWeight={600}>
            Products
          </Typography>
          <Typography fontSize={14} color="text.secondary">
            Manage your products
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          sx={{
            bgcolor: "#000",
            px: 3,
            borderRadius: 2,
            "&:hover": { bgcolor: "#111" },
          }}
         onClick={() => setOpen(true)}
        >
          Add Product
        </Button>
        <AddItemDialog
        open={open}
        onClose={() => setOpen(false)}
      />
      </Box>

      {/* ===== Search & Mode ===== */}
      <Box display="flex" gap={2} mb={3}>
        <TextField
          fullWidth
          placeholder="Search products..."
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchOutlinedIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
          sx={{
            bgcolor: "#fff",
            borderRadius: 2,
          }}
        />
      </Box>

      {/* ===== Stats Cards ===== */}
      <Box display="flex" gap={2} mb={4}>
        <Card
          sx={{
            flex: 1,
            borderRadius: 3,
            boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
          }}
        >
          <CardContent
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Box>
              <Typography fontSize={13} color="text.secondary">
                Total Products
              </Typography>
              <Typography fontSize={26} fontWeight={600}>
                0
              </Typography>
            </Box>

            <Box
              sx={{
                width: 42,
                height: 42,
                borderRadius: 2,
                bgcolor: "#f1f5f9",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Inventory2OutlinedIcon />
            </Box>
          </CardContent>
        </Card>

        <Card
          sx={{
            flex: 1,
            borderRadius: 3,
            boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
          }}
        >
          <CardContent
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Box>
              <Typography fontSize={13} color="text.secondary">
                Stock Value
              </Typography>
              <Typography fontSize={26} fontWeight={600}>
                0
              </Typography>
            </Box>

            <Box
              sx={{
                width: 42,
                height: 42,
                borderRadius: 2,
                bgcolor: "#eef2ff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <MonetizationOnOutlinedIcon color="primary" />
            </Box>
          </CardContent>
        </Card>
      </Box>

      {/* ===== Empty State ===== */}
      {products.length === 0 && (
        <Box
          p={6}
          textAlign="center"
          border="1px dashed #e2e8f0"
          borderRadius={3}
          bgcolor="#fff"
        >
          <Inventory2OutlinedIcon
            sx={{ fontSize: 48, color: "#cbd5e1", mb: 1 }}
          />

          <Typography fontWeight={600} mb={0.5}>
            No products found
          </Typography>

          <Typography fontSize={14} color="text.secondary" mb={2}>
            Start by adding your first product
          </Typography>

          <Button
                      variant="contained"
                      sx={{
                        bgcolor: "#000",
                        borderRadius: 2,
                        px: 3,
                        "&:hover": { bgcolor: "#111" },
                      }}
                      onClick={() => setOpen(true)}
                    >
                      Add Product
                    </Button>
                    <AddItemDialog
                  open={open}
                  onClose={() => setOpen(false)}
                />
        </Box>
      )}
    </Box>
  );
}
