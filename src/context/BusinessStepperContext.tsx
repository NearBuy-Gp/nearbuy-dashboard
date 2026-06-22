// BusinessStepperContext.tsx
import React, { createContext, useContext, useState } from "react";

export type StepKey = 1 | 2 | 3 ;

interface StepperContextType {
  activeStep: StepKey;
  completedSteps: StepKey[];
  goToStep: (step: StepKey) => void;
  completeStep: (step: StepKey) => void;
}

const BusinessStepperContext = createContext<StepperContextType | null>(null);

export const BusinessStepperProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [activeStep, setActiveStep] = useState<StepKey>(1);
  const [completedSteps, setCompletedSteps] = useState<StepKey[]>([]);

  const completeStep = (step: StepKey) => {
    if (!completedSteps.includes(step)) {
      setCompletedSteps((prev) => [...prev, step]);
    }
    const LAST_STEP = 3;

     if (step < LAST_STEP) {
      setActiveStep((step + 1) as StepKey);
      }
  };

  const goToStep = (step: StepKey) => {
    if (step === 1 || completedSteps.includes((step - 1) as StepKey)) {
      setActiveStep(step);
    }
  };

  return (
    <BusinessStepperContext.Provider
      value={{ activeStep, completedSteps, goToStep, completeStep }}
    >
      {children}
    </BusinessStepperContext.Provider>
  );
};

export const useBusinessStepper = () => {
  const ctx = useContext(BusinessStepperContext);
  if (!ctx) {
    throw new Error(
      "useBusinessStepper must be used inside BusinessStepperProvider",
    );
  }
  return ctx;
};
