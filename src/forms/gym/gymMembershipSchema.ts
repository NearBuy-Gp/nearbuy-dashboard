// forms/gym/gymMembershipSchema.ts
import { FormField } from "../types";

export const gymMembershipSchema: FormField[] = [
  {
    name: "photo",
    label: "Photo",
    type: "image",
    required: true,
    grid: 4,
  },
  {
    name: "name",
    label: "Membership Name",
    type: "text",
    required: true,
    grid: 8,
  },

  {
    name: "categoryId",
    label: "Category",
    type: "select",
    required: true,
    grid: 12,
  },
  {
    name: "price",
    label: "Price (EGP)",
    type: "number",
    required: true,
    grid: 6,
  },
  {
    name: "validity",
    label: "Validity",
    type: "text",
    placeholder: "e.g. 1 month / 3 months / year",
    grid: 6,
    isAttribute: true,
  },
  {
    name: "accessLevel",
    label: "Access Level",
    type: "text",
    placeholder: "Gym, Classes, VIP, Sauna",
    grid: 12,
    isAttribute: true,

  },
  {
    name: "benefits",
    label: "Benefits",
    type: "multiselect",
    grid: 12,
    options: [
      { label: "Unlimited Classes", value: "classes" },
      { label: "VIP Access", value: "vip" },
      { label: "Sauna", value: "sauna" },
      { label: "PT Discount", value: "pt_discount" },
    ],
  isAttribute: true,
  },
];
