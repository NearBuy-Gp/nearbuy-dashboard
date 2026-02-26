import { axiosClient } from "../config/axiosClient";
import { BusinessOnboardingData } from "../context/BusinessOnboardingContext";
import { TargetAudience } from "../types/business";

type AutoGenerationResponse = {
  description: string;
  tags: string[];
};

export const autoGenerationService = {
  generateBusiness(data: BusinessOnboardingData) {
    const payload = {
      name: data.name,
      category: data.category,
      type: data.type,
      mainItems: data.mainItems,
      mainItemsOthers: data.mainItemsOthers,
      targetAudience: data.targetAudience,
      targetAudienceOthers: data.targetAudienceOther,
    };

    return axiosClient.post<AutoGenerationResponse>(
      "/api/auto-generation/business",
      payload,
    );
  },
};
