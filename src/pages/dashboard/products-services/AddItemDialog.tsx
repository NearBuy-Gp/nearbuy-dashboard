import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
  Box,
  TextField,
  MenuItem,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useBusinessOnboarding } from "../../../context/BusinessOnboardingContext";
import { getFormSchema } from "../../../forms/getSchema";

import DynamicForm from "../../../components/forms/DynamicForm";
import { useEffect, useState } from "react";
import {
  getCategoriesByItemType,
  Category,
} from "../../../services/categoriesByItemtype";
import { getItemTypeByBusiness } from "../../../forms/getItemType";
import { addManualItem } from "../../../services/addItem";
import { useParams } from "react-router-dom";


interface Props {
  open: boolean;
  onClose: () => void;
}

export default function AddItemDialog({ open, onClose }: Props) {
  const { data: business } = useBusinessOnboarding();
  const { businessId } = useParams();

  const [categories, setCategories] = useState<Category[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(false);
  

  // ✅ Gym offering type (default = Gym Class)
  const [gymOfferingType, setGymOfferingType] = useState<
    "gym_class" | "membership_plan"
  >("gym_class");

  const itemType =
  business && business.category
    ? getItemTypeByBusiness(
        business.category,
        business.type,
        gymOfferingType
      )
    : null;



  useEffect(() => {
  if (!business || !itemType) return;

  setLoadingCategories(true);

  getCategoriesByItemType(itemType)
    .then((res) => {
      setCategories(res.data);
    })
    .catch((err) => {
      console.error("Failed to load categories", err);
    })
    .finally(() => {
      setLoadingCategories(false);
    });
}, [business, itemType]);


  // ✅ schema selection (gym uses offering type)
  const schema = getFormSchema(
    business.category,
    business.category === "gym" ? gymOfferingType : business.type
  );

  if (!schema) return null;

 const schemaWithCategories = schema.map((field) =>
  field.name === "categoryId"
    ? {
        ...field,
        options: categories.map((c) => ({
          label: c.key,   //  UI
          value: c._id,   //  backend
        })),
        loading: loadingCategories,
      }
    : field
);


  const handleSubmit = async (formData: any) => {
    try {
      if (!businessId) {
        console.error("Business ID is missing");
        return;
      }

      const {
        name,
        description,
        price,
        images,
        isAvailable,
        categoryId,
        ...attributes
      } = formData;

      const payload = {
        name,
        description,
        price,
        images,
        isAvailable: isAvailable ?? true,
        businessId: business.id,
        type:
          business.category === "gym"
            ? gymOfferingType
            : itemType,
        categoryId,
        attributes,
      };
       console.log(businessId)
      await addManualItem(businessId, payload);
      onClose();
    } catch (error) {
      console.error("Failed to add item", error);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          height: "67vh",
          borderRadius: 4,
          display: "flex",
          flexDirection: "column",
        },
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          alignItems: "center",
          px: 3,
          py: 2,
        }}
      >
        <Box>
          <Typography fontSize={22} fontWeight={600} lineHeight={1.2}>
            Add New Item
          </Typography>

          <Typography fontSize={13} color="text.secondary" sx={{ mt: 0.5 }}>
            {business.category} Management
          </Typography>
        </Box>

        <IconButton
          onClick={onClose}
          sx={{
            ml: "auto",
            bgcolor: "#f3f4f6",
            "&:hover": {
              bgcolor: "#e5e7eb",
            },
          }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent
        dividers
        sx={{
          overflowY: "auto",
          px: 4,
          pt: 3,
          pb: 3,
          flex: 1,
        }}
      >
        {/* ✅ Gym offering selector */}
        {business.category === "gym" && (
          <Box sx={{ mb: 3 }}>
            <Typography fontSize={14} fontWeight={500} mb={1}>
              Type of Offering
            </Typography>

            <TextField
              select
              fullWidth
              value={gymOfferingType}
              onChange={(e) =>
                setGymOfferingType(
                  e.target.value as "gym_class" | "membership_plan"
                )
              }
            >
              <MenuItem value="gym_class">Gym Class</MenuItem>
              <MenuItem value="membership_plan">Membership Plan</MenuItem>
            </TextField>
          </Box>
        )}

        <DynamicForm
          schema={schemaWithCategories}
          onSubmit={handleSubmit}
        />
      </DialogContent>
    </Dialog>
  );
}
