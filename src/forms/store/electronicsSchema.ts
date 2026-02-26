import { FormField } from "../types";

export const electronicsSchema: FormField[] = [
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

  // 🔹 STATIC LIST
  {
    name: "type",
    label: "Electronics Type",
    type: "select",
    required: true,
    grid: 6,
    options: [
      { label: "Mobile Phones", value: "mobiles" },
      { label: "Tablets", value: "tablets" },
      { label: "Laptops & Computers", value: "laptops" },
      { label: "Accessories", value: "accessories" },
      { label: "Home Appliances", value: "home_appliances" },
      { label: "Air Conditioners", value: "air_conditioners" },
      { label: "Televisions", value: "tv" },
    ],
  },

  //  API
  {
    name: "categoryId",
    label: "Category",
    type: "select",
    required: true,
    grid: 6,
  },

  {
    name: "modelNumber",
    label: "Model Number",
    type: "text",
    grid: 6,
  },
  {
    name: "brand",
    label: "Brand",
    type: "text",
    grid: 6,
  },
  {
    name: "description",
    label: "Description",
    type: "textarea",
    grid: 12,
  },
  {
    name: "warranty",
    label: "Warranty",
    type: "text",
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
    grid: 3,
  },
];
