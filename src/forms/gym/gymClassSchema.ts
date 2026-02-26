// forms/gym/gymClassSchema.ts
import { FormField } from "../types";

export const gymClassSchema: FormField[] = [
  {
    name: "images",
    label: "Photo",
    type: "image",
    required: true,
    grid: 4,
  },
  {
    name: "name",
    label: "Class Name",
    type: "text",
    required: true,
    grid: 8,
  },

  {
    name: "categoryId",
    label: "Class category",
    type: "select",
    required: true,
    grid: 6,
  },

  {
    name: "trainerName",
    label: "Trainer Name",
    type: "text",
    required: true,
    grid: 6,
    isAttribute: true,
  },
  {
    name: "description",
    label: "Description",
    type: "textarea",
    grid: 12,
  },
  {
    name: "schedule",
    label: "Schedule",
    type: "text",
    placeholder: "e.g. Mon/Wed 6pm",
    grid: 6,
    isAttribute: true,
  },
  {
    name: "duration",
    label: "Duration",
    type: "text",
    placeholder: "e.g. 45 minutes",
    grid: 6,
    isAttribute: true,
  },
  {
    name: "capacity",
    label: "Max Capacity",
    type: "number",
    grid: 6,
    isAttribute: true,
  },
  {
    name: "intensityLevel",
    label: "Intensity Level",
    type: "select",
    grid: 6,
    options: [
      { label: "Low", value: "low" },
      { label: "Medium", value: "medium" },
      { label: "High", value: "high" },
    ],
    isAttribute: true,
  },
  {
    name: "price",
    label: "Price per Month (EGP)",
    type: "number",
    required: true,
    grid: 6,
  },
];
