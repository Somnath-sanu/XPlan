import { useStore } from "@/store/store";
import { Text, View } from "react-native";

export default function InsightsPrioritySection() {
  const { items } = useStore();
  const highPriority = items.filter(
    (item) => item.priority === "high" && !item.completed,
  ).length;

  const highPriorityTone =
    highPriority === 0
      ? "Everything critical is covered."
      : "Handle these first for a smoother day.";

  return (
    <View className="rounded-glass border border-glass-border/80 bg-glass/80 p-4">
      <View className="flex-row items-center justify-between">
        <Text className="text-sm font-semibold text-foreground">
          High priority remaining
        </Text>
        <View
          className={`rounded-full px-3 py-1 ${highPriority ? "bg-priority-high" : "bg-priority-low"}`}
        >
          <Text
            className={`text-xs font-bold uppercase ${
              highPriority
                ? "text-priority-high-foreground"
                : "text-priority-low-foreground"
            }`}
          >
            {highPriority ? "Action" : "Clear"}
          </Text>
        </View>
      </View>
      <Text className="mt-1 text-3xl font-extrabold text-foreground">
        {highPriority}
      </Text>
      <Text className="mt-1 text-sm text-muted-foreground">
        {highPriorityTone}
      </Text>
    </View>
  );
}
