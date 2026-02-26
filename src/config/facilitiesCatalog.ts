import { BusinessCategory ,FacilityType } from "../types/business";

export const FACILITIES_CATALOG: Record<
  Exclude<BusinessCategory, "">,
  {
    label: string;
    facilities: { id: FacilityType; label: string }[];
  }
> = {
  store: {
    label: "Store Facilities",
    facilities: [
      { id: FacilityType.HOME_DELIVERY, label: "Home delivery" },
      { id: FacilityType.IN_STORE_PICKUP, label: "In-store pickup" },
      { id: FacilityType.ONLINE_ORDERING, label: "Online ordering" },
      { id: FacilityType.WARRANTY, label: "Warranty available" },
      { id: FacilityType.AFTER_SALES, label: "After-sales support" },
      { id: FacilityType.PARKING, label: "Parking available" },
      { id: FacilityType.WHEELCHAIR, label: "Wheelchair access" },
      { id: FacilityType.CARD_PAYMENT, label: "Card payments" },
    ],
  },

  restaurant: {
    label: "Restaurant Facilities",
    facilities: [
      { id: FacilityType.DINE_IN, label: "Dine in" },
      { id: FacilityType.TAKEAWAY, label: "Takeaway" },
      { id: FacilityType.DELIVERY, label: "Delivery" },
      { id: FacilityType.OUTDOOR, label: "Outdoor seating" },
      { id: FacilityType.FAMILY, label: "Family friendly" },
      { id: FacilityType.KIDS_MENU, label: "Kids menu" },
      { id: FacilityType.WIFI, label: "WiFi available" },
      { id: FacilityType.SMOKING, label: "Smoking area" },
      { id: FacilityType.CARD_PAYMENT, label: "Accepts cards" },
    ],
  },

  clinic: {
    label: "Clinic Facilities",
    facilities: [
      { id: FacilityType.APPOINTMENT, label: "Appointment required" },
      { id: FacilityType.INSURANCE, label: "Insurance accepted" },
      { id: FacilityType.LAB, label: "Lab services" },
      { id: FacilityType.WHEELCHAIR, label: "Wheelchair access" },
      { id: FacilityType.EMERGENCY, label: "Emergency cases" },
      { id: FacilityType.PARKING, label: "Parking available" },
    ],
  },

  gym: {
    label: "Gym Facilities",
    facilities: [
      { id: FacilityType.TRAINER, label: "Personal trainer" },
      { id: FacilityType.CLASSES, label: "Group classes" },
      { id: FacilityType.WOMEN_HOURS, label: "Women only hours" },
      { id: FacilityType.LOCKER, label: "Locker" },
      { id: FacilityType.SHOWERS, label: "Showers" },
      { id: FacilityType.NUTRITION, label: "Nutrition guidance" },
      { id: FacilityType.PARKING, label: "Parking available" },
      { id: FacilityType.AC, label: "Air conditioned" },
    ],
  },

  service: {
    label: "Service Facilities",
    facilities: [
      { id: FacilityType.ONSITE, label: "Onsite service" },
      { id: FacilityType.HOME_SERVICE, label: "Home service" },
      { id: FacilityType.APPOINTMENT, label: "Appointment required" },
      { id: FacilityType.EMERGENCY, label: "Emergency service" },
      { id: FacilityType.WARRANTY, label: "Warranty available" },
      { id: FacilityType.BOOKING, label: "Online booking" },
      { id: FacilityType.CARD_PAYMENT, label: "Accepts cards" },
    ],
  },
};
