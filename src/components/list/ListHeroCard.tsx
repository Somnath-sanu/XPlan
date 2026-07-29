import { useStore } from "@/store/store";
import { Text, View } from "react-native";

const ListHeroCard = () => {
  const { items } = useStore();

  const completedCount = items.filter((item) => item.completed).length;
  const pendingCount = items.length - completedCount;
  const completionRate = items.length
    ? Math.round((completedCount / items.length) * 100)
    : 0;

  return (
    <View className="overflow-hidden rounded-glass border border-primary/20 bg-primary p-5">
      <View className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/15" />
      <View className="absolute -bottom-10 right-10 h-24 w-24 rounded-full bg-white/10" />

      <Text className="text-xs font-semibold uppercase tracking-[1.4px] text-primary-foreground/70">
        XPlan
      </Text>

      <Text className="mt-1 text-3xl font-extrabold text-primary-foreground">
        Your Board
      </Text>

      <Text className="mt-1 text-sm text-primary-foreground/85">
        {pendingCount} pending · {completedCount} completed
      </Text>

      <View className="mt-4 overflow-hidden rounded-full bg-white/25">
        <View
          className="h-2 rounded-full bg-white"
          style={{ width: `${completionRate}%` }}
        />
      </View>
    </View>
  );
};

export default ListHeroCard;
