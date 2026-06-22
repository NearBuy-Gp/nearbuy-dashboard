import { FormField } from "./types";

export const clinicSchema: FormField[] = [
  {
    name: "images",
    label: "Service Photo",
    type: "image",
    required: true,
    grid: 4,
  },
  {
    name: "name",
    label: "Service Name",
    type: "text",
    required: true,
    placeholder: "e.g. Dental Filling",
    grid: 8,
  },
  {
  name: "categoryId",
  label: "Service Category",
  type: "select",
  required: true,
  grid: 12,
},
  {
    name: "doctorName",
    label: "Doctor Name",
    type: "text",
    required: true,
    placeholder: "Dr. Ahmed Ibrahim",
    grid: 6,
    isAttribute: true,
  },
  {
    name: "doctorSpecialization",
    label: "Doctor Specialization",
    type: "text",
    placeholder: "e.g. Dental Specialist",
    grid: 6,
    isAttribute: true,

  },
  {
    name: "description",
    label: "Description",
    type: "textarea",
    placeholder: "Explain the service details...",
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
    name: "waitingPeriod",
    label: "Waiting Period",
    type: "text",
    placeholder: "15 mins",
    grid: 6,
    isAttribute: true,
  },
];
