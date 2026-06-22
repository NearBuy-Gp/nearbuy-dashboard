import { FormField } from "../types";

export const pharmacySchema: FormField[] = [
  {
    name: "images",
    label: "Product Image",
    type: "image",
    required: true,
    grid: 4,
  },
  {
    name: "name",
    label: "Product Name",
    type: "text",
    required: true,
    grid: 8,
  },

  //  STATIC LIST
  /*{
    name: "type",
    label: "Product Type",
    type: "select",
    required: true,
    grid: 6,
    options: [
      { label: "Medications", value: "medications" },
      { label: "Hair Care", value: "hair_care" },
      { label: "Skin Care", value: "skin_care" },
      { label: "Daily Essentials", value: "daily_essentials" },
      { label: "Mom & Baby", value: "mom_baby" },
      { label: "Vitamins & Supplements", value: "vitamins" },
      { label: "Health Care Devices", value: "devices" },
      { label: "Pet Supplies", value: "pet_supplies" },
    ],
  },*/

  //  API
  {
    name: "categoryId",
    label: "Category",
    type: "select",
    required: true,
    grid: 6,
  },

  {
    name: "brand",
    label: "Brand",
    type: "text",
    isAttribute: true,
    grid: 6,
  },
  {
    name: "description",
    label: "Description",
    type: "textarea",
    grid: 12,
  },
  {
    name: "activeIngredients",
    label: "Active Ingredients",
    type: "tags",
    isAttribute: true,
    grid: 6,
  },
  {
    name: "dosageForm",
    label: "Dosage Form",
    type: "select",
    grid: 6,
    options: [
      { label: "Tablet", value: "tablet" },
      { label: "Syrup", value: "syrup" },
      { label: "Drops", value: "drops" },
      { label: "Ointment", value: "ointment" },
    ],
    isAttribute: true,
  },
  {
    name: "packageSize",
    label: "Package Size",
    type: "text",
    isAttribute: true,
    grid: 6,
  },
  {
    name: "price",
    label: "Price (EGP)",
    type: "number",
    required: true,
    grid: 3,
  },
  {
    name: "stock",
    label: "Stock",
    type: "number",
    required: true,
    isAttribute: true,
    grid: 3,
  },
];
