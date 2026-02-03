import { BusinessCategory, MainItem } from "../types/business";

export type MainItemOption = {
  label: string;
  value: MainItem;
};

export const MAIN_ITEMS_CATALOG: Record<
  Exclude<BusinessCategory, "">,
  MainItemOption[]
> = {
  store: [
    { label: "Groceries", value: MainItem.GROCERIES },
    { label: "Fresh produce", value: MainItem.FRESH_PRODUCE },
    { label: "Snacks", value: MainItem.SNACKS },
    { label: "Beverages", value: MainItem.BEVERAGES },
    { label: "Dairy products", value: MainItem.DAIRY_PRODUCTS },
    { label: "Frozen food", value: MainItem.FROZEN_FOOD },
    { label: "Cleaning supplies", value: MainItem.CLEANING_SUPPLIES },
    { label: "Personal care", value: MainItem.PERSONAL_CARE },
    { label: "Baby products", value: MainItem.BABY_PRODUCTS },
    { label: "Household essentials", value: MainItem.HOUSEHOLD_ESSENTIALS },
    { label: "Mobile accessories", value: MainItem.MOBILE_ACCESSORIES },
    { label: "Electronics", value: MainItem.ELECTRONICS },
    { label: "Health & wellness products", value: MainItem.HEALTH_WELLNESS },
    { label: "Pet food", value: MainItem.PET_FOOD },
    { label: "Bakery items", value: MainItem.BAKERY_ITEMS },
  ],

  restaurant: [
    { label: "Sandwiches", value: MainItem.SANDWICHES },
    { label: "Burgers", value: MainItem.BURGERS },
    { label: "Grilled items", value: MainItem.GRILLED_ITEMS },
    { label: "Fried chicken", value: MainItem.FRIED_CHICKEN },
    { label: "Pasta", value: MainItem.PASTA },
    { label: "Pizza", value: MainItem.PIZZA },
    { label: "Seafood plates", value: MainItem.SEAFOOD_PLATES },
    { label: "Salads", value: MainItem.SALADS },
    { label: "Fries & sides", value: MainItem.SIDES },
    { label: "Breakfast", value: MainItem.BREAKFAST },
    { label: "Desserts", value: MainItem.DESSERTS },
    { label: "Oriental dishes", value: MainItem.ORIENTAL_DISHES },
    { label: "Beverages", value: MainItem.BEVERAGES_MENU },
    { label: "Shawarma", value: MainItem.SHAWARMA },
    { label: "Family meals", value: MainItem.FAMILY_MEALS },
  ],

  clinic: [
    { label: "General consultation", value: MainItem.GENERAL_CONSULTATION },
    { label: "Follow-up visit", value: MainItem.FOLLOW_UP },
    { label: "Pediatric checkup", value: MainItem.PEDIATRIC_CHECKUP },
    { label: "Dermatology session", value: MainItem.DERMATOLOGY_SESSION },
    { label: "Dental examination", value: MainItem.DENTAL_EXAMINATION },
    { label: "Teeth cleaning", value: MainItem.TEETH_CLEANING },
    { label: "Filling & treatment", value: MainItem.DENTAL_FILLING },
    { label: "Lab tests", value: MainItem.LAB_TESTS },
    { label: "Blood analysis", value: MainItem.BLOOD_ANALYSIS },
    { label: "Ultrasound", value: MainItem.ULTRASOUND },
    { label: "Prescription renewal", value: MainItem.PRESCRIPTION_RENEWAL },
    { label: "Vaccinations", value: MainItem.VACCINATIONS },
    { label: "Emergency cases", value: MainItem.EMERGENCY_CASES_CLINIC },
    { label: "Wound care", value: MainItem.WOUND_CARE },
    {
      label: "Chronic disease management",
      value: MainItem.CHRONIC_DISEASE_MANAGEMENT,
    },
  ],

  gym: [
    { label: "Strength training", value: MainItem.STRENGTH_TRAINING },
    { label: "Cardio workouts", value: MainItem.CARDIO_WORKOUTS },
    { label: "Personal training", value: MainItem.PERSONAL_TRAINING },
    { label: "Fitness assessment", value: MainItem.FITNESS_ASSESSMENT },
    { label: "Group classes", value: MainItem.GROUP_CLASSES },
    { label: "CrossFit", value: MainItem.CROSSFIT },
    { label: "HIIT sessions", value: MainItem.HIIT },
    { label: "Yoga", value: MainItem.YOGA },
    { label: "Pilates", value: MainItem.PILATES },
    { label: "Zumba", value: MainItem.ZUMBA },
    { label: "Spinning", value: MainItem.SPINNING },
    { label: "Weightlifting", value: MainItem.WEIGHTLIFTING },
    { label: "Stretching sessions", value: MainItem.STRETCHING },
    { label: "Nutrition guidance", value: MainItem.NUTRITION_GUIDANCE },
    { label: "Weight loss programs", value: MainItem.WEIGHT_LOSS_PROGRAMS },
  ],

  service: [
    { label: "Home cleaning", value: MainItem.HOME_CLEANING },
    { label: "Deep cleaning", value: MainItem.DEEP_CLEANING },
    { label: "AC maintenance", value: MainItem.AC_MAINTENANCE },
    { label: "Plumbing repair", value: MainItem.PLUMBING_REPAIR },
    { label: "Electrical work", value: MainItem.ELECTRICAL_WORK },
    { label: "Appliance repair", value: MainItem.APPLIANCE_REPAIR },
    { label: "Mobile repair", value: MainItem.MOBILE_REPAIR },
    { label: "Car wash", value: MainItem.CAR_WASH },
    { label: "Beauty services", value: MainItem.BEAUTY_SERVICES },
    { label: "Hair styling", value: MainItem.HAIR_STYLING },
    { label: "Home painting", value: MainItem.HOME_PAINTING },
    { label: "Furniture assembly", value: MainItem.FURNITURE_ASSEMBLY },
    { label: "Pest control", value: MainItem.PEST_CONTROL },
    { label: "Emergency repair", value: MainItem.EMERGENCY_REPAIR },
    { label: "Installation services", value: MainItem.INSTALLATION_SERVICES },
  ],
};
