import { FormField } from "./types";

export const serviceSchema: FormField[] = [
  {
    name: "images",
    label: "Photo",
    type: "image",
    grid: 4,
  },
  {
    name: "name",
    label: "Name",
    type: "text",
    required: true,
    placeholder: "Service name",
    grid: 8,
  },
  {
    name: "duration",
    label: "Duration",
    type: "text",
    placeholder: "e.g. 1 hour",
    grid: 12,
  },
  {
    name: "description",
    label: "Description",
    type: "textarea",
    placeholder: "Describe the service...",
    grid: 12,
  },
  {
    name: "price",
    label: "Price (EGP)",
    type: "number",
    required: true,
    grid: 6,
  },

  // Visit Type (static select)
  {
    name: "visitType",
    label: "Visit Type",
    type: "select",
    required: true,
    grid: 6,
    options: [
      { label: "In-shop", value: "in-shop" },
      { label: "Out-shop", value: "out-shop" },
    ],
  },

  //  Category (dynamic – from API)
  {
    name: "categoryId",
    label: "Category",
    type: "select",
    required: true,
    grid: 12,
    // options  runtime from API
  },
];
