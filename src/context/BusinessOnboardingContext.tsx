import React, { createContext, useContext, useState } from "react";
import {
  BusinessCategory,
  WorkingDay,
  MainItem,
  TargetAudience,
} from "../types/business";
/* ========= TYPES ========= */

export interface WorkingHour {
  day: WorkingDay;
  from: string;
  to: string;
  isClosed: boolean;
}

export interface SocialLinks {
  facebook?: string;
  instagram?: string;
  tiktok?: string;
  twitter?: string;
  linkedIn?: string;
}

export interface BusinessOnboardingData {
  
   id?: string;
   _id?: string;
  /* ===== STEP 1 ===== */
  name: string;
  description: string;
  tags: string[];
  category: BusinessCategory | null;
  type: string; // subCategory = type
  phone?: string;
  email?: string;
  website?: string;
  whatsappNumber?: string;
  social: SocialLinks;
  mainItems: MainItem[];
  mainItemsOthers: string[];
  targetAudience: TargetAudience[];
  targetAudienceOther: string[];
  images: string[]; // logo only for now (array)
  //rate?: number;

  /* ===== STEP 2 ===== */
  address: string;
  location: {
    coordinates: [number, number]; // [lng, lat]
  };

  /* ===== STEP 3 ===== */
  workingHours: WorkingHour[];
  facilities: string[];
}

/* ========= INITIAL STATE ========= */

const initialData: BusinessOnboardingData = {
  
  id: undefined,
  
  // Step 1
  name: "",
  description: "",
  tags: [],
  category: null,
  type: "",
  phone: "",
  email: "",
  website: "",
  whatsappNumber: "",
  social: {},
  mainItems: [] as MainItem[],
  mainItemsOthers: [],
  targetAudience: [] as TargetAudience[],
  targetAudienceOther: [],
  images: [] as string[],
  //rate: 0,




  // Step 2
  address: "",
  location: {
    coordinates: [0, 0],
  },

  // Step 3
  workingHours: [],
  facilities: [],
};

/* ========= CONTEXT ========= */

interface BusinessOnboardingContextValue {
  data: BusinessOnboardingData;
  setData: React.Dispatch<React.SetStateAction<BusinessOnboardingData>>;
  resetData: () => void;
  setBusinessId: (id: string) => void;
  rate: number;        
  setRate: (rate: number) => void; 
}

const BusinessOnboardingContext =
  createContext<BusinessOnboardingContextValue | null>(null);

/* ========= PROVIDER ========= */

export const BusinessOnboardingProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [data, setData] = useState<BusinessOnboardingData>(initialData);
  const [rate, setRate] = useState<number>(0); 

  const resetData = () => {
    setData(initialData);
  };

  const setBusinessId = (id: string) => {
    setData((prev) => ({
      ...prev,
      businessId: id,
    }));
  };

  return (
    <BusinessOnboardingContext.Provider
      value={{
        data,
        setData,
        resetData,
        setBusinessId, 
        rate,    
        setRate, 
      }}
    >
      {children}
    </BusinessOnboardingContext.Provider>
  );
};


/* ========= HOOK ========= */

export const useBusinessOnboarding = () => {
  const context = useContext(BusinessOnboardingContext);
  if (!context) {
    throw new Error(
      "useBusinessOnboarding must be used within BusinessOnboardingProvider",
    );
  }
  return context;
};
