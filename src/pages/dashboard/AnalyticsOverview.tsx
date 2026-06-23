import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Box, Typography } from "@mui/material";
import { useBusinessOnboarding } from "../../context/BusinessOnboardingContext";
import {
  getProfileVisits,
  getAudienceAnalytics,
  getTopProducts,
  getNearbyCompetition,
} from "../../services/analytics.service";
import {
  ProfileVisits,
  AudienceAnalytics,
  TopProduct,
  NearbyCompetition,
} from "../../types/analytics.types";
import ProfileVisitsCards from "../../components/analytics/ProfileVisitsCards";
import AudienceInsights from "../../components/analytics/AudienceInsights";
import TopProducts from "../../components/analytics/TopProducts";
import NearbyCompetitionComponent from "../../components/analytics/NearbyCompetition";

export default function Analytics() {
  const { businessId } = useParams();
  const { data: businessData, rate } = useBusinessOnboarding();

  const [profileVisits, setProfileVisits] = useState<ProfileVisits | null>(null);
  const [audience, setAudience] = useState<AudienceAnalytics | null>(null);
  const [topProducts, setTopProducts] = useState<TopProduct[]>([]);
  const [competition, setCompetition] = useState<NearbyCompetition | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!businessId) return;

    Promise.all([
      getProfileVisits(businessId),
      getAudienceAnalytics(businessId),
      getTopProducts(businessId),
      getNearbyCompetition(businessId),
    ])
      .then(([visits, audienceData, products, competitionData]) => {
        setProfileVisits(visits);
        setAudience(audienceData);
        setTopProducts(products);
        setCompetition(competitionData);
      })
      .catch((err) => console.error("Analytics fetch error:", err))
      .finally(() => setLoading(false));
  }, [businessId]);

  if (loading) return <Box p={4}>Loading analytics...</Box>;

  return (
    <Box>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Box>
          <Typography variant="h5" fontWeight="bold">
            {businessData.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Analytics Dashboard
          </Typography>
        </Box>
      </Box>

      {/* Profile Visits Cards */}
      {profileVisits && (
        <ProfileVisitsCards
          data={profileVisits}
          rate={rate}
        />
      )}

      {/* Audience Insights */}
      {audience && <AudienceInsights data={audience} />}

      {/* Top Products */}
      {topProducts.length > 0 && <TopProducts data={topProducts} />}

      {/* Nearby Competition */}
      {competition && <NearbyCompetitionComponent data={competition} />}
    </Box>
  );
}