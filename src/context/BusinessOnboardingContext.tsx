import { createContext, useContext, useState, ReactNode } from "react";

/* ========= Types ========= */

export type BusinessInfo = {
  name: string;
  logo: File | null;
  categoryId: string;
  subCategoryId: string;
  targetAudience: string[];
  mainItems: string[];
  description: string;
  tags: string[];
};

export type LocationInfo = {
  address: string;
  lat: number | null;
  lng: number | null;
};

export type ContactInfo = {
  phone: string;
  whatsapp: string;
  email: string;
};

type BusinessOnboardingContextType = {
  businessInfo: BusinessInfo;
  location: LocationInfo;
  contact: ContactInfo;

  setBusinessInfo: (data: Partial<BusinessInfo>) => void;
  setLocation: (data: Partial<LocationInfo>) => void;
  setContact: (data: Partial<ContactInfo>) => void;
};

/* ========= Default Values ========= */

const defaultBusinessInfo: BusinessInfo = {
  name: "",
  logo: null,
  categoryId: "",
  subCategoryId: "",
  targetAudience: [],
  mainItems: [],
  description: "",
  tags: [],
};

const defaultLocation: LocationInfo = {
  address: "",
  lat: null,
  lng: null,
};

const defaultContact: ContactInfo = {
  phone: "",
  whatsapp: "",
  email: "",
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

  const [contact, setContactState] =
    useState<ContactInfo>(defaultContact);

  /* ===== Update helpers ===== */

  const setBusinessInfo = (data: Partial<BusinessInfo>) => {
    setBusinessInfoState((prev) => ({ ...prev, ...data }));
  };

  const setLocation = (data: Partial<LocationInfo>) => {
    setLocationState((prev) => ({ ...prev, ...data }));
  };

  const setContact = (data: Partial<ContactInfo>) => {
    setContactState((prev) => ({ ...prev, ...data }));
  };

  return (
    <BusinessOnboardingContext.Provider
      value={{
        businessInfo,
        location,
        contact,
        setBusinessInfo,
        setLocation,
        setContact,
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
