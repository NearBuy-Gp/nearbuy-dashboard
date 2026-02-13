import { FormField } from "./types";

export const restaurantSchema: FormField[] = [
  {
    name: "photo",
    label: "Item Image",
    type: "image",
    required: true,
    grid: 4,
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
    name: "menuType",
    label: "Menu Type",
    type: "select",
    required: true,
    grid: 6,
    options: [
      { label: "Burgers", value: "burgers" },
      { label: "Sandwiches", value: "sandwiches" },
      { label: "Fried Chicken", value: "fried_chicken" },
      { label: "Meals", value: "meals" },
      { label: "Pizza", value: "pizza" },
      { label: "Shawarma", value: "shawarma" },
      { label: "Grills", value: "grills" },
      { label: "Pasta", value: "pasta" },
      { label: "Sides & Appetizers", value: "sides" },
      { label: "Salads", value: "salads" },
      { label: "Desserts", value: "desserts" },
      { label: "Drinks", value: "drinks" },
    ],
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
    type: "multiselect",
    grid: 6,
    options: [
      { label: "Small", value: "small" },
      { label: "Medium", value: "medium" },
      { label: "Large", value: "large" },
    ],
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
];
