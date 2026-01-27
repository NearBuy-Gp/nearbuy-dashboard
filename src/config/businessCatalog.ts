export type BusinessCategory =
  | "store"
  | "restaurant"
  | "clinic"
  | "gym"
  | "service";

export const BUSINESS_CATALOG = {
  store: {
    label: "Store",
    subCategories: [
      { id: "electronics", label: "Electronics" },
      { id: "clothing", label: "Clothing" },
      { id: "supermarket", label: "Supermarket" },
      { id: "pharmacy", label: "Pharmacy" },
    ],
  },

  restaurant: {
    label: "Restaurant",
    subCategories: [
      { id: "fast_food", label: "Fast Food" },
      { id: "cafe", label: "Cafe" },
      { id: "dessert", label: "Dessert" },
      { id: "seafood", label: "Seafood" },
    ],
  },

  clinic: {
    label: "Clinic",
    subCategories: [
      { id: "dentist", label: "Dentist" },
      { id: "dermatology", label: "Dermatology" },
      { id: "pediatric", label: "Pediatric" },
      { id: "general_clinic", label: "General Clinic" },
    ],
  },

  gym: {
    label: "Gym",
    subCategories: [
      { id: "crossfit", label: "CrossFit" },
      { id: "bodybuilding", label: "Bodybuilding" },
      { id: "pilates", label: "Pilates" },
    ],
  },

  service: {
    label: "Service",
    subCategories: [
      { id: "repair", label: "Repair" },
      { id: "cleaning", label: "Cleaning" },
      { id: "beauty", label: "Beauty" },
      { id: "consulting", label: "Consulting" },
    ],
  },
} as const;
export type BusinessCategoryKey = keyof typeof BUSINESS_CATALOG;
