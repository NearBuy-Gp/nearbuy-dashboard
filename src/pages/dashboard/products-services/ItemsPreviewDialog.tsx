import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Button,
  Card,
  Typography,
  Grid,
} from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { useBusinessOnboarding } from "../../../context/BusinessOnboardingContext";
import { getFormSchema } from "../../../forms/getSchema";
import DynamicForm from "../../../components/forms/DynamicForm";
import { addBulkItems } from "../../../services/ItemsService";
import { getCategoriesByItemType } from "../../../services/categoriesByItemtype";
import { getItemTypeByBusiness } from "../../../forms/getItemType";

interface Props {
  open: boolean;
  onClose: () => void;
  items: any[];
  onSaved: () => void;
}

export default function ItemsPreviewDialog({
  open,
  onClose,
  items,
  onSaved,
}: Props) {
  const { businessId } = useParams();
  const { data: business } = useBusinessOnboarding();

  const [previewItems, setPreviewItems] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(false);

  const [gymOfferingType, setGymOfferingType] = useState<
    "gym_class" | "membership_plan"
  >("gym_class");

  /* ===========================
     Fetch categories
  =========================== */
  useEffect(() => {
    if (!business?.category || !business?.type) return;

    const itemType = getItemTypeByBusiness(
      business.category,
      business.type,
      gymOfferingType
    );

    if (!itemType) return;

    setLoadingCategories(true);

    getCategoriesByItemType(itemType)
      .then((res) => {
        //console.log(" Categories loaded:", res.data);
        setCategories(res.data);
      })
      .catch((err) => console.error(" Failed to load categories", err))
      .finally(() => setLoadingCategories(false));
  }, [business, gymOfferingType]);

  /* ===========================
     Schema
  =========================== */
  const schema = useMemo(() => {
    if (!business) return null;

    return getFormSchema(
      business.category,
      business.category === "gym" ? gymOfferingType : business.type
    );
  }, [business, gymOfferingType]);

  /* ===========================
     Inject categories in schema
  =========================== */
  const schemaWithCategories = useMemo(() => {
    if (!schema) return null;

    return schema.map((field: any) =>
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
  }, [schema, categories, loadingCategories]);

  /* ===========================
     INIT ITEMS (🔥 FIX HERE)
  =========================== */
  useEffect(() => {
    if (!items.length || !categories.length) return;


    const mapped = items.map((item, index) => {
      const flatItem = {
        ...item,
        ...item.attributes,
      };

      let categoryId = item.categoryId;

      //  convert category name → id
      if (!categoryId && item.attributes?.category) {
        const aiCategory = item.attributes.category;

        const matched = categories.find(
          (c) =>
            c.key?.trim().toLowerCase() ===
            aiCategory?.trim().toLowerCase()
        );

        if (matched) {
          categoryId = matched._id;
          
        } else {
          console.warn(
            ` No match for item ${index}:`,
            aiCategory
          );
        }
      }

      return {
        ...flatItem,
        categoryId,
      };
    });


    setPreviewItems(mapped);
  }, [items, categories]);

  /* ===========================
     Update item
  =========================== */
  const handleItemChange = (index: number, updated: any) => {
    setPreviewItems((prev) => {
      const newItems = [...prev];
      newItems[index] = updated;
      return newItems;
    });
  };

  /* ===========================
     Remove item
  =========================== */
  const handleRemove = (index: number) => {
    setPreviewItems((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  /* ===========================
     Map form -> payload
  =========================== */
  const mapToPayload = (formData: any) => {
    if (!schemaWithCategories || !business) return null;

    const attributes: Record<string, any> = {};
    const baseFields: Record<string, any> = {};

    schemaWithCategories.forEach((field: any) => {
      const value = formData[field.name];

      if (value === undefined) return;

      if (field.isAttribute) {
        attributes[field.name] = value;
      } else {
        const key = field.mapTo || field.name;
        baseFields[key] = value;
      }
    });

    if (!business?.category || !business?.type) return null;

    const itemType = getItemTypeByBusiness(
      business.category,
      business.type
    );

    return {
      ...baseFields,
      price: Number(baseFields.price),
      images: Array.isArray(baseFields.images)
        ? baseFields.images
        : [],
      isAvailable: baseFields.isAvailable ?? true,
      businessId,
      type: itemType,
      attributes,
    };
  };

  /* ===========================
     SAVE BULK
  =========================== */
  const handleSave = async () => {
    if (!businessId) return;

    try {
      const payload = previewItems
        .map(mapToPayload)
        .filter(Boolean);

      if (payload.length === 0) {
        alert("No valid items to save");
        return;
      }

      await addBulkItems(businessId, payload);

      onSaved();
      onClose();
    } catch (err) {
      console.error(" Bulk save failed", err);
    }
  };

  if (!schemaWithCategories) return null;

  /* ===========================
     UI
  =========================== */
  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle>
        <Typography fontWeight={600}>
          Review Extracted Items
        </Typography>
      </DialogTitle>

      <DialogContent dividers>
        {previewItems.length === 0 ? (
          <Box textAlign="center" py={5}>
            <Typography color="text.secondary">
              No items found
            </Typography>
          </Box>
        ) : (
          <Grid container spacing={2}>
            {previewItems.map((item, index) => (
              <Grid key={index} size={{ xs: 12, md: 6 }}>
                <Card sx={{ borderRadius: 4, p: 2 }}>
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    mb={2}
                  >
                    <Typography fontWeight={600}>
                      Item #{index + 1}
                    </Typography>

                    <Button
                      size="small"
                      color="error"
                      onClick={() => handleRemove(index)}
                    >
                      Remove
                    </Button>
                  </Box>

                  <DynamicForm
                    schema={schemaWithCategories}
                    initialValues={item}
                    hideSubmit
                    onSubmit={(updated) =>
                      handleItemChange(index, updated)
                    }
                  />
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </DialogContent>

      <DialogActions>
        <Button
          onClick={onClose}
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
          onClick={handleSave}
          sx={{ bgcolor: "#000", px: 3, borderRadius: 2 }}
        >
          Save All
        </Button>
      </DialogActions>
    </Dialog>
  );
}