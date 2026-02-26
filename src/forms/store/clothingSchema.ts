import { FormField } from "../types";

export const clothingSchema: FormField[] = [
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
  {
    name: "description",
    label: "Description",
    type: "textarea",
    grid: 12,
  },

  // 🔹 STATIC LIST
  /*{
    name: "targetAudience",
    label: "Target Audience",
    type: "select",
    required: true,
    grid: 6,
    options: [
      { label: "Men", value: "men" },
      { label: "Women", value: "women" },
      { label: "Kids", value: "kids" },
      { label: "Babies", value: "babies" },
    ],
  },
*/
  //  API
  {
    name: "categoryId",
    label: "Category",
    type: "select",
    required: true,
    grid: 6,
  },

   {
    name: "size",
    label: "Available Sizes",
    type: "select",
    grid: 6,
    options: [
  { label: "Small", value: "small" },
  { label: "Medium", value: "medium" },
  { label: "Large", value: "large" },
],
   isAttribute: true,
  },
  {
    name: "colorsAvailable",
    label: "Colors Available",
    type: "tags",
    grid: 6,
    isAttribute: true,
  },
  {
    name: "material",
    label: "Material",
    type: "text",
    grid: 6,
    isAttribute: true,
  },
  {
    name: "brand",
    label: "Brand",
    type: "text",
    grid: 6,
    isAttribute: true,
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
    grid: 3,
    isAttribute: true,
  },
];
