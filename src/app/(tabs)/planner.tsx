import PlannerFormCard from "@/components/planner/PlannerFormCard";
import PlannerHeroImage from "@/components/planner/PlannerHeroImage";
import TabScreenBackground from "@/components/TabScreenBackground";
import { useSessionToken } from "@/lib/use-session-token";
import { useStore } from "@/store/store";
import { FontAwesome6 } from "@expo/vector-icons";
import { Text, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";

const PlannerScreen = () => {
  const { token } = useSessionToken();
  const { items } = useStore();

  const pendingCount = items.filter((item) => !item.completed).length;
  const highPriorityCount = items.filter(
    (item) => !item.completed && item.priority === "high",
  ).length;

  const totalQuantity = items
    .filter((item) => !item.completed)
    .reduce((sum, item) => sum + (item.quantity ?? 0), 0);

  return (
    <KeyboardAwareScrollView
      bottomOffset={80}
      contentContainerStyle={{ padding: 20, gap: 14 }}
      showsVerticalScrollIndicator={false}
      className="flex-1 bg-background py-4 pt-4"
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
    >
      <TabScreenBackground />

      <View className="gap-4 rounded-glass border border-glass-border/80 bg-glass/75 p-5">
        <View className="flex-row items-start justify-between">
          <View className="flex-1 pr-4">
            <Text className="text-xs font-semibold uppercase tracking-[1.2px] text-muted-foreground">
              XPlan
            </Text>
            <Text className="mt-1 text-3xl font-bold leading-9 text-foreground">
              Plan smarter, stay calm.
            </Text>
            <Text className="mt-2 text-sm leading-5 text-muted-foreground">
              Capture reminders with category, optional quantity, and due time
              in one place.
            </Text>
          </View>

          <View className="h-12 w-12 items-center justify-center rounded-2xl bg-primary">
            <FontAwesome6
              name="wand-magic-sparkles"
              size={18}
              color="#ffffff"
            />
          </View>
        </View>

        <View className="flex-row gap-2">
          <View className="flex-1 rounded-2xl border border-glass-border/70 bg-background/60 p-3">
            <Text className="text-xs font-medium uppercase tracking-[1px] text-muted-foreground">
              Pending
            </Text>
            <Text className="mt-1 text-xl font-bold text-foreground">
              {pendingCount}
            </Text>
          </View>

          <View className="flex-1 rounded-2xl border border-glass-border/70 bg-background/60 p-3">
            <Text className="text-xs font-medium uppercase tracking-[1px] text-muted-foreground">
              High
            </Text>
            <Text className="mt-1 text-xl font-bold text-foreground">
              {highPriorityCount}
            </Text>
          </View>

          <View className="flex-1 rounded-2xl border border-glass-border/70 bg-background/60 p-3">
            <Text className="text-xs font-medium uppercase tracking-[1px] text-muted-foreground">
              Units
            </Text>
            <Text className="mt-1 text-xl font-bold text-foreground">
              {totalQuantity}
            </Text>
          </View>
        </View>
      </View>

      <PlannerHeroImage />

      <View className="px-1">
        <Text className="text-xs font-semibold uppercase tracking-[1px] text-muted-foreground">
          Build your board
        </Text>
        <Text className="mt-1 text-sm text-muted-foreground">
          Add tasks with the right category, urgency, and optional due time.
        </Text>
      </View>

      <PlannerFormCard token={token} />
    </KeyboardAwareScrollView>
  );
};
export default PlannerScreen;
