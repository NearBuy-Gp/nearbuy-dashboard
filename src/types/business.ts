export enum BusinessType {
  // Store
  ELECTRONICS = "electronics",
  CLOTHING = "clothing",
  SUPERMARKET = "supermarket",
  PHARMACY = "pharmacy",

  // Restaurant
  FAST_FOOD = "fast_food",
  CAFE = "cafe",
  DESSERT = "dessert",
  SEAFOOD = "seafood",

  // Clinic
  DENTIST = "dentist",
  DERMATOLOGY = "dermatology",
  PEDIATRIC = "pediatric",
  GENERAL_CLINIC = "general_clinic",

  // Gym
  CROSSFIT = "crossfit",
  BODYBUILDING = "bodybuilding",
  PILATES = "pilates",

  // Service
  REPAIR = "repair",
  CLEANING = "cleaning",
  BEAUTY = "beauty",
  CONSULTING = "consulting",
}

export enum MainItem {
  GROCERIES = "groceries",
  FRESH_PRODUCE = "fresh_produce",
  SNACKS = "snacks",
  BEVERAGES = "beverages",
  DAIRY_PRODUCTS = "dairy_products",
  FROZEN_FOOD = "frozen_food",
  CLEANING_SUPPLIES = "cleaning_supplies",
  PERSONAL_CARE = "personal_care",
  BABY_PRODUCTS = "baby_products",
  HOUSEHOLD_ESSENTIALS = "household_essentials",
  MOBILE_ACCESSORIES = "mobile_accessories",
  ELECTRONICS = "electronics",
  HEALTH_WELLNESS = "health_wellness",
  PET_FOOD = "pet_food",
  BAKERY_ITEMS = "bakery_items",

  // restaurant
  SANDWICHES = "sandwiches",
  BURGERS = "burgers",
  GRILLED_ITEMS = "grilled_items",
  FRIED_CHICKEN = "fried_chicken",
  PASTA = "pasta",
  PIZZA = "pizza",
  SEAFOOD_PLATES = "seafood_plates",
  SALADS = "salads",
  SIDES = "sides",
  BREAKFAST = "breakfast",
  DESSERTS = "desserts",
  ORIENTAL_DISHES = "oriental_dishes",
  BEVERAGES_MENU = "beverages_menu",
  SHAWARMA = "shawarma",
  FAMILY_MEALS = "family_meals",

  // clinic
  GENERAL_CONSULTATION = "general_consultation",
  FOLLOW_UP = "follow_up",
  PEDIATRIC_CHECKUP = "pediatric_checkup",
  DERMATOLOGY_SESSION = "dermatology_session",
  DENTAL_EXAMINATION = "dental_examination",
  TEETH_CLEANING = "teeth_cleaning",
  DENTAL_FILLING = "dental_filling",
  LAB_TESTS = "lab_tests",
  BLOOD_ANALYSIS = "blood_analysis",
  ULTRASOUND = "ultrasound",
  PRESCRIPTION_RENEWAL = "prescription_renewal",
  VACCINATIONS = "vaccinations",
  EMERGENCY_CASES_CLINIC = "emergency_cases_clinic",
  WOUND_CARE = "wound_care",
  CHRONIC_DISEASE_MANAGEMENT = "chronic_disease_management",

  // gym
  STRENGTH_TRAINING = "strength_training",
  CARDIO_WORKOUTS = "cardio_workouts",
  PERSONAL_TRAINING = "personal_training",
  FITNESS_ASSESSMENT = "fitness_assessment",
  GROUP_CLASSES = "group_classes",
  CROSSFIT = "crossfit",
  HIIT = "hiit",
  YOGA = "yoga",
  PILATES = "pilates",
  ZUMBA = "zumba",
  SPINNING = "spinning",
  WEIGHTLIFTING = "weightlifting",
  STRETCHING = "stretching",
  NUTRITION_GUIDANCE = "nutrition_guidance",
  WEIGHT_LOSS_PROGRAMS = "weight_loss_programs",

  // service
  HOME_CLEANING = "home_cleaning",
  DEEP_CLEANING = "deep_cleaning",
  AC_MAINTENANCE = "ac_maintenance",
  PLUMBING_REPAIR = "plumbing_repair",
  ELECTRICAL_WORK = "electrical_work",
  APPLIANCE_REPAIR = "appliance_repair",
  MOBILE_REPAIR = "mobile_repair",
  CAR_WASH = "car_wash",
  BEAUTY_SERVICES = "beauty_services",
  HAIR_STYLING = "hair_styling",
  HOME_PAINTING = "home_painting",
  FURNITURE_ASSEMBLY = "furniture_assembly",
  PEST_CONTROL = "pest_control",
  EMERGENCY_REPAIR = "emergency_repair",
  INSTALLATION_SERVICES = "installation_services",

  OTHERS = "others",
}

export enum TargetAudience {
  FAMILY = "family",
  ATHLETES = "athletes",
  CHILDREN = "children",
  SENIORS = "seniors",
  TOURISTS = "tourists",
  OTHERS = "others",
}

export type BusinessCategory =
  | "store"
  | "restaurant"
  | "clinic"
  | "gym"
  | "service";

export type WorkingDay =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";


  export enum FacilityType {
  // store
  HOME_DELIVERY = "home_delivery",
  IN_STORE_PICKUP = "in_store_pickup",
  ONLINE_ORDERING = "online_ordering",
  WARRANTY = "warranty",
  AFTER_SALES = "after_sales_support",
  PARKING = "parking_available",
  WHEELCHAIR = "wheelchair_access",
  CARD_PAYMENT = "card_payments",

  // restaurant
  DINE_IN = "dine_in",
  TAKEAWAY = "takeaway",
  DELIVERY = "delivery",
  OUTDOOR = "outdoor_seating",
  FAMILY = "family_friendly",
  KIDS_MENU = "kids_menu",
  WIFI = "wifi_available",
  SMOKING = "smoking_area",

  // clinic
  APPOINTMENT = "appointment_required",
  INSURANCE = "insurance_accepted",
  LAB = "lab_services",
  EMERGENCY = "emergency_cases",

  // gym
  TRAINER = "personal_trainer",
  CLASSES = "group_classes",
  WOMEN_HOURS = "women_only_hours",
  LOCKER = "locker",
  SHOWERS = "showers",
  NUTRITION = "nutrition_guidance",
  AC = "air_conditioned",

  // service
  ONSITE = "onsite_service",
  HOME_SERVICE = "home_service",
  BOOKING = "online_booking",
  EMERGENCY_SERVICE = "emergency_service",
}

