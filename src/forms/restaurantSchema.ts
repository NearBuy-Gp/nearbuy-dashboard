import { FormField } from "./types";

export const restaurantSchema: FormField[] = [
  {
    name: "images",
    label: "Item Image",
    type: "image",
    required: true,
    grid: 4,
    isAttribute: false,
    mapTo: "images",
  },
  {
    name: "name",
    label: "Item Name",
    type: "text",
    required: true,
    grid: 8,
  },

  // 🔹 STATIC LIST
  {
    name: "menuCategory",
    label: "Menu Type",
    type: "select",
    required: true,
    grid: 6,
   options: [
  { label: "Burgers", value: "Burgers" },
  { label: "Sandwiches", value: "Sandwiches" },
  { label: "Fried Chicken", value: "Fried Chicken" },
  { label: "Meals", value: "Meals" },
  { label: "Pizza", value: "Pizza" },
  { label: "Shawarma", value: "Shawarma" },
  { label: "Grills", value: "Grills" },
  { label: "Pasta", value: "Pasta" },
  { label: "Sides & Appetizers", value: "Sides & Appetizers" },
  { label: "Salads", value: "Salads" },
  { label: "Desserts", value: "Desserts" },
  { label: "Drinks", value: "Drinks" },
],
        isAttribute: true,
  },

  // 🔹 API (shared category)
  {
    name: "categoryId",
    label: "Category",
    type: "select",
    required: true,
    grid: 6,
  },

  {
    name: "description",
    label: "Description",
    type: "textarea",
    grid: 12,
  },

  // 🔹 MULTI VALUES

  {
    name: "sizes",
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
    name: "price",
    label: "Price (EGP)",
    type: "number",
    required: true,
    grid: 6,
  },

  // 🔹 STOCK / AVAILABILITY
  {
    name: "isAvailable",
    label: "Available",
    type: "switch",
    grid: 6,
    defaultValue: true,
  },

  {
    name: "tags",
    label: "Tags",
    type: "multiselect",
    grid: 6,
    options: [
      { label: "Spicy", value: "spicy" },
      { label: "Original", value: "original" },
      //{ label: "Best Seller", value: "best_seller" },
     // { label: "Chef Recommendation", value: "chef_choice" },
    ],
    isAttribute: true,
  },
];
