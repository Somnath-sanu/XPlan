import { useStore } from "@/store/store";
import { FontAwesome6 } from "@expo/vector-icons";
import { Text, View } from "react-native";

export default function InsightsStatsSection() {
  const { items } = useStore();

  const totalItems = items.length;
  const completedItems = items.filter((item) => item.completed).length;
  const pendingItems = totalItems - completedItems;

  const completionRate = totalItems
    ? Math.round((completedItems / totalItems) * 100)
    : 0;

  return (
    <>
      <View className="flex-row gap-2">
        <View className="flex-1 rounded-glass border border-glass-border/80 bg-glass/80 p-3.5">
          <View className="h-8 w-8 items-center justify-center rounded-xl bg-primary">
            <FontAwesome6 name="clock" size={16} color="#fff" />
          </View>
          <Text className="mt-3 text-[10px] uppercase tracking-[1px] text-muted-foreground">
            Pending
          </Text>
          <Text className="mt-1 text-2xl font-extrabold text-foreground">
            {pendingItems}
          </Text>
        </View>

        <View className="flex-1 rounded-glass border border-glass-border/80 bg-glass/80 p-3.5">
          <View className="h-8 w-8 items-center justify-center rounded-xl bg-primary">
            <FontAwesome6 name="check" size={16} color="#fff" />
          </View>
          <Text className="mt-3 text-[10px] uppercase tracking-[1px] text-muted-foreground">
            Done
          </Text>
          <Text className="mt-1 text-2xl font-extrabold text-foreground">
            {completedItems}
          </Text>
        </View>

        <View className="flex-1 rounded-glass border border-glass-border/80 bg-glass/80 p-3.5">
          <View className="h-8 w-8 items-center justify-center rounded-xl bg-primary">
            <FontAwesome6 name="layer-group" size={16} color="#fff" />
          </View>
          <Text className="mt-3 text-[10px] uppercase tracking-[1px] text-muted-foreground">
            Total
          </Text>
          <Text className="mt-1 text-2xl font-extrabold text-foreground">
            {totalItems}
          </Text>
        </View>
      </View>

      <View className="rounded-glass border border-glass-border/80 bg-glass/80 p-4">
        <View className="flex-row items-center justify-between">
          <Text className="text-sm font-semibold text-foreground">
            Completion rate
          </Text>
          <Text className="text-sm font-semibold text-primary">
            {completionRate}%
          </Text>
        </View>
        <View className="mt-3 overflow-hidden rounded-full bg-secondary">
          <View
            className="h-3 rounded-full bg-ring"
            style={{ width: `${Math.max(2, completionRate)}%` }}
          />
        </View>
      </View>
    </>
  );
}
