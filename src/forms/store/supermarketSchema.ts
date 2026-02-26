import { FormField } from "../types";

export const supermarketSchema: FormField[] = [
  // ---------- BASE FIELDS ----------

  {
    name: "images",
    label: "Product Image",
    type: "image",
    required: true,
    grid: 4,
    isAttribute: false,
    mapTo: "images",
  },
  {
    name: "name",
    label: "Product Name",
    type: "text",
    required: true,
    grid: 8,
  },
  {
    name: "description",
    label: "Description",
    type: "textarea",
    grid: 12,
  },

  /*{
    name: "productType",
    label: "Product Type",
    type: "select",
    required: true,
    grid: 6,
    options: [
      { label: "Fruit & Veg", value: "fruit_veg" },
      { label: "Bakery", value: "bakery" },
      { label: "Poultry, Meat & Seafood", value: "meat_seafood" },
      { label: "Frozen Food", value: "frozen" },
      { label: "Dairy & Eggs", value: "dairy_eggs" },
      { label: "Beverages", value: "beverages" },
      { label: "Snacks & Chocolate", value: "snacks" },
      { label: "Cleaning & Laundry", value: "cleaning" },
      { label: "Personal Care", value: "personal_care" },
      { label: "Baby Corner", value: "baby" },
      { label: "Pet Care", value: "pet" },
    ],
  },*/

  {
    name: "categoryId",
    label: "Category",
    type: "select",
    required: true,
    grid: 6,
    mapTo: "categoryId", // 👈 backend expects categoryId
  },

  {
    name: "price",
    label: "Price (EGP)",
    type: "number",
    required: true,
    grid: 6,
  },

   {
    name: "isAvailable",
    label: "Available",
    type: "switch",
    grid: 6,
    defaultValue: true,
  },

  // ---------- ATTRIBUTES ----------

  {
    name: "brand",
    label: "Brand",
    type: "text",
    grid: 6,
    isAttribute: true,
  },
  {
    name: "weight",
    label: "Weight",
    type: "text",
    grid: 6,
    isAttribute: true,
  },
  {
    name: "stock",
    label: "Stock",
    type: "number",
    grid: 6,
    isAttribute: true,
  },
];
