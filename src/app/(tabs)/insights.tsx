import ClearCompletedButton from "@/components/insights/ClearCompletedButton";
import InsightsCategorySection from "@/components/insights/InsightsCategorySection";
import InsightsPrioritySection from "@/components/insights/InsightsPrioritySection";
import InsightsStatsSection from "@/components/insights/InsightsStatsSection";
import ReportBugButton from "@/components/insights/ReportBugButton";
import UserProfile from "@/components/insights/UserProfile";
import TabScreenBackground from "@/components/TabScreenBackground";
import { useSessionToken } from "@/lib/use-session-token";
import { ScrollView } from "react-native";

const InsightsScreen = () => {
  const { token } = useSessionToken();

  return (
    <ScrollView
      className="flex-1 bg-background py-4 pt-4"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ padding: 20, gap: 14 }}
      contentInsetAdjustmentBehavior="automatic"
    >
      <TabScreenBackground />

      <UserProfile />
      <InsightsStatsSection />
      <InsightsCategorySection />
      <InsightsPrioritySection />
      <ReportBugButton />
      <ClearCompletedButton token={token} />
    </ScrollView>
  );
};

export default InsightsScreen;
