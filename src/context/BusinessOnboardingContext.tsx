import { createContext, useContext, useState, ReactNode } from "react";

/* ========= Shared Types ========= */

export type SocialPlatform =
  | "instagram"
  | "facebook"
  | "twitter"
  | "linkedin";

export type SocialItem = {
  platform: SocialPlatform;
  url: string;
};

/* ========= Step 1 – Business Info ========= */

export type BusinessInfo = {
  name: string;
  logo: File | null;
  categoryId: string;
  subCategoryId: string;
  audience: string[];
  items: string[];
  description: string;
  tags: string[];
  socials: SocialItem[];
  contact: {
    phone: string;
    whatsapp: string;
    email: string;
  };
};

/* ========= Step 2 – Location ========= */

export type Branch = {
  id: number;
  address: string;
  lat: number | null;
  lng: number | null;
  isMain: boolean;
};

export type LocationInfo = {
  branches: Branch[];
};

/* ========= Step 3 – Operations ========= */

export type TimeSlot = {
  from: string;
  to: string;
};

export type DaySchedule = {
  enabled: boolean;
  is24h: boolean;
  slots: TimeSlot[];
};

export type OperationsInfo = {
  hours: {
    monday: DaySchedule;
    tuesday: DaySchedule;
    wednesday: DaySchedule;
    thursday: DaySchedule;
    friday: DaySchedule;
    saturday: DaySchedule;
    sunday: DaySchedule;
  };
  facilities: string[]; // IDs from backend
};

/* ========= Context Type ========= */

type BusinessOnboardingContextType = {
  businessInfo: BusinessInfo;
  location: LocationInfo;
  operations: OperationsInfo;

  setBusinessInfo: (data: Partial<BusinessInfo>) => void;
  setLocation: (data: LocationInfo) => void;
  setOperations: (data: Partial<OperationsInfo>) => void;
};

/* ========= Defaults ========= */

const defaultBusinessInfo: BusinessInfo = {
  name: "",
  logo: null,
  categoryId: "",
  subCategoryId: "",
  audience: [],
  items: [],
  description: "",
  tags: [],
  socials: [],
  contact: {
    phone: "",
    whatsapp: "",
    email: "",
  },
};

const defaultLocation: LocationInfo = {
  branches: [
    {
      id: 1,
      address: "",
      lat: null,
      lng: null,
      isMain: true,
    },
  ],
};

const emptyDay: DaySchedule = {
  enabled: true,
  is24h: false,
  slots: [{ from: "09:00", to: "17:00" }],
};

const defaultOperations: OperationsInfo = {
  hours: {
    monday: { ...emptyDay },
    tuesday: { ...emptyDay },
    wednesday: { ...emptyDay },
    thursday: { ...emptyDay },
    friday: { ...emptyDay },
    saturday: { ...emptyDay },
    sunday: { ...emptyDay },
  },
  facilities: [],
};

/* ========= Context ========= */

const BusinessOnboardingContext =
  createContext<BusinessOnboardingContextType | null>(null);

/* ========= Provider ========= */

export const BusinessOnboardingProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [businessInfo, setBusinessInfoState] =
    useState<BusinessInfo>(defaultBusinessInfo);

  const [location, setLocationState] =
    useState<LocationInfo>(defaultLocation);

  const [operations, setOperationsState] =
    useState<OperationsInfo>(defaultOperations);

  /* ===== setters ===== */

  const setBusinessInfo = (data: Partial<BusinessInfo>) => {
    setBusinessInfoState((prev) => ({ ...prev, ...data }));
  };

  const setLocation = (data: LocationInfo) => {
    setLocationState(data);
  };

  const setOperations = (data: Partial<OperationsInfo>) => {
    setOperationsState((prev) => ({ ...prev, ...data }));
  };

  return (
    <BusinessOnboardingContext.Provider
      value={{
        businessInfo,
        location,
        operations,
        setBusinessInfo,
        setLocation,
        setOperations,
      }}
    >
      {children}
    </BusinessOnboardingContext.Provider>
  );
};

/* ========= Hook ========= */

export const useBusinessOnboarding = () => {
  const context = useContext(BusinessOnboardingContext);
  if (!context) {
    throw new Error(
      "useBusinessOnboarding must be used inside BusinessOnboardingProvider"
    );
  }
  return context;
};
