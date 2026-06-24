export interface ProfileVisits {
  totalVisits: number;
  todayVisits: number;
  thisWeekVisits: number;
}

export interface AgeGroup {
  ageRange: string;
  count: number;
}

export interface UserType {
  type: string;
  count: number;
}

export interface Interest {
  interest: string;
  count: number;
}

export interface AudienceAnalytics {
  ageGroups: AgeGroup[];
  userTypes: UserType[];
  interests: Interest[];
}

export interface TopProduct {
  productId: string;
  productName: string;
  totalViews: number;
}

export interface Competitor {
  _id: string;
  name: string;
  address: string;
  category: string;
  rate: number;
  distance: number;
}

export interface NearbyCompetition {
  totalCompetitors: number;
  radius: string;
  category: string;
  competitors: Competitor[];
}