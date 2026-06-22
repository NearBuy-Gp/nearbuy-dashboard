import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
  Box,
  TextField,
  MenuItem,
  Button,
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
import {
  addManualItem,
  updateItem,
  deleteItem,
} from "../../../services/ItemsService";
import { useParams } from "react-router-dom";

interface Props {
  open: boolean;
  onClose: () => void;
  mode: "add" | "edit";
  item?: any;
}

export default function ItemDialog({
  open,
  onClose,
  mode,
  item,
}: Props) {
  const { data: business } = useBusinessOnboarding();
  const { businessId } = useParams();

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(false);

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
      .then((res) => setCategories(res.data))
      .catch((err) => console.error("Failed to load categories", err))
      .finally(() => setLoadingCategories(false));
  }, [business, itemType]);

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
            label: c.key,
            value: c._id,
          })),
          loading: loadingCategories,
        }
      : field
  );

  const defaultValues =
    mode === "edit" && item
      ? {
          ...item,
          ...item.attributes,
        }
      : {};

  const handleSubmit = async (formData: any) => {
    try {
      if (!businessId) return;

      const attributes: Record<string, any> = {};
      const baseFields: Record<string, any> = {};

      schemaWithCategories.forEach((field) => {
        const value = formData[field.name];
        if (value === undefined) return;

        if (field.isAttribute) {
          attributes[field.name] = value;
        } else {
          const key = field.mapTo || field.name;
          baseFields[key] = value;
        }
      });

      const payload = {
        ...baseFields,
        price: Number(baseFields.price),
        images: Array.isArray(baseFields.images) ? baseFields.images : [],
        isAvailable: baseFields.isAvailable ?? true,
        businessId,
        type: itemType,
        attributes: {
          ...attributes,
          stock: attributes.stock
            ? Number(attributes.stock)
            : undefined,
        },
      };

      if (mode === "add") {
        await addManualItem(businessId, payload);
      }

      if (mode === "edit" && item) {
        await updateItem(businessId, item._id, payload);
      }

      onClose();
    } catch (error) {
      console.error("Failed operation", error);
    }
  };

  const handleDelete = async () => {
    try {
      if (!businessId || !item) return;
      await deleteItem(businessId, item._id);
      setConfirmOpen(false);
      onClose();
    } catch (error) {
      console.error("Failed to delete", error);
    }
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            height: "70vh",
            borderRadius: 4,
            display: "flex",
            flexDirection: "column",
          },
        }}
      >
        <DialogTitle sx={{ display: "flex", alignItems: "center" }}>
          <Typography fontSize={22} fontWeight={600}>
            {mode === "add" ? "Add New Item" : "Edit Item"}
          </Typography>

          <IconButton onClick={onClose} sx={{ ml: "auto" }}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers sx={{ px: 4, py: 3 }}>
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
                    e.target.value as
                      | "gym_class"
                      | "membership_plan"
                  )
                }
              >
                <MenuItem value="gym_class">Gym Class</MenuItem>
                <MenuItem value="membership_plan">
                  Membership Plan
                </MenuItem>
              </TextField>
            </Box>
          )}

          <DynamicForm
            schema={schemaWithCategories}
            initialValues={defaultValues}
            onSubmit={handleSubmit}
            submitLabel={mode === "add" ? "Add Item" : "Save Changes"}
            extraActions={
              mode === "edit" ? (
                <Button
                  variant="outlined"
                  color="error"
                  sx={{
                    borderRadius: 3,
                    height: 44,
                    px: 3,
                    textTransform: "none",
                  }}
                  onClick={() => setConfirmOpen(true)}
                >
                  Delete item
                </Button>
              ) : null
            }
          />
        </DialogContent>
      </Dialog>

      {/* Confirmation Dialog */}
      <Dialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
      >
        <DialogTitle>Delete Item</DialogTitle>
        <DialogContent>
          <Typography mb={3}>
            Are you sure you want to delete this item?
          </Typography>

          <Box display="flex" justifyContent="flex-end" gap={2}>
            <Button
              variant="outlined"
              onClick={() => setConfirmOpen(false)}
               sx={{
               border: "1px solid #cbcbcb",
               color: "#000",
              textTransform: "none",
              }}
            >
              Cancel
            </Button>

            <Button
              variant="contained"
              color="error"
               sx={{
                border: "1px solid #cbcbcb",
                textTransform: "none",
               }}
              onClick={handleDelete}
            >
              Yes, Delete
            </Button>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
}