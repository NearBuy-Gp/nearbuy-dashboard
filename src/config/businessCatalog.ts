import { BusinessType, BusinessCategory } from "../types/business";

export const BUSINESS_CATALOG: Record<
  Exclude<BusinessCategory, "">,
  {
    label: string;
    subCategories: { id: BusinessType; label: string }[];
  }
> = {
  store: {
    label: "Store",
    subCategories: [
      { id: BusinessType.ELECTRONICS, label: "Electronics" },
      { id: BusinessType.CLOTHING, label: "Clothing" },
      { id: BusinessType.SUPERMARKET, label: "Supermarket" },
      { id: BusinessType.PHARMACY, label: "Pharmacy" },
    ],
  },

  restaurant: {
    label: "Restaurant",
    subCategories: [
      { id: BusinessType.FAST_FOOD, label: "Fast Food" },
      { id: BusinessType.CAFE, label: "Cafe" },
      { id: BusinessType.DESSERT, label: "Dessert" },
      { id: BusinessType.SEAFOOD, label: "Seafood" },
    ],
  },

  clinic: {
    label: "Clinic",
    subCategories: [
      { id: BusinessType.DENTIST, label: "Dentist" },
      { id: BusinessType.DERMATOLOGY, label: "Dermatology" },
      { id: BusinessType.PEDIATRIC, label: "Pediatric" },
      { id: BusinessType.GENERAL_CLINIC, label: "General Clinic" },
    ],
  },

  gym: {
    label: "Gym",
    subCategories: [
      { id: BusinessType.CROSSFIT, label: "Crossfit" },
      { id: BusinessType.BODYBUILDING, label: "Bodybuilding" },
      { id: BusinessType.PILATES, label: "Pilates" },
    ],
  },

  service: {
    label: "Service",
    subCategories: [
      { id: BusinessType.REPAIR, label: "Repair" },
      { id: BusinessType.CLEANING, label: "Cleaning" },
      { id: BusinessType.BEAUTY, label: "Beauty" },
      { id: BusinessType.CONSULTING, label: "Consulting" },
    ],
  },
};
