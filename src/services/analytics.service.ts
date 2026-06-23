import { axiosClient } from "../config/axiosClient";
import {
  ProfileVisits,
  AudienceAnalytics,
  TopProduct,
  NearbyCompetition,
} from "../types/analytics.types";

export const getProfileVisits = (businessId: string): Promise<ProfileVisits> =>
  axiosClient.get(`/api/analytics/business/${businessId}/profile-visits`).then((r) => r.data);

export const getAudienceAnalytics = (businessId: string): Promise<AudienceAnalytics> =>
  axiosClient.get(`/api/analytics/business/${businessId}/audience`).then((r) => r.data);

export const getTopProducts = (businessId: string): Promise<TopProduct[]> =>
  axiosClient.get(`/api/analytics/business/${businessId}/top-products`).then((r) => r.data);

export const getNearbyCompetition = (businessId: string): Promise<NearbyCompetition> =>
  axiosClient.get(`/api/analytics/business/${businessId}/nearby-competition`).then((r) => r.data);