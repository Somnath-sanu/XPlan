import { useStore } from "@/store/store";
import { Text, View } from "react-native";

const palette = ["#74c49a", "#8ec5ff", "#f3bc84", "#b69cff", "#f3a1bd", "#7fd1c0", "#c9a0dc"];

const categoryColor = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return palette[Math.abs(hash) % palette.length];
};

export default function InsightsCategorySection() {
  const { items } = useStore();
  const total = items.length;

  const categories = items.reduce<Record<string, number>>((acc, item) => {
    acc[item.category] = (acc[item.category] ?? 0) + 1;
    return acc;
  }, {});
  const categoryEntries = Object.entries(categories).sort(
    (a, b) => b[1] - a[1],
  );

  return (
    <View className="rounded-3xl border border-border bg-card p-4">
      <View className="flex-row items-center justify-between">
        <Text className="text-sm font-semibold text-foreground">
          Items by category
        </Text>
        <Text className="text-xs uppercase tracking-[1px] text-muted-foreground">
          {categoryEntries.length} groups
        </Text>
      </View>

      {categoryEntries.map(([category, count]) => {
        const widthPercent = total
          ? Math.max(10, Math.round((count / total) * 100))
          : 10;
        return (
          <View key={category} className="mt-3">
            <View className="mb-1 flex-row items-center justify-between">
              <Text className="text-sm font-medium text-foreground">
                {category}
              </Text>
              <Text className="text-sm text-muted-foreground">{count}</Text>
            </View>
            <View className="overflow-hidden rounded-full bg-secondary">
              <View
                className="h-2 rounded-full"
                style={{
                  width: `${widthPercent}%` as `${number}%`,
                  backgroundColor: categoryColor(category),
                }}
              />
            </View>
          </View>
        );
      })}

      {categoryEntries.length === 0 ? (
        <View className="mt-3 rounded-2xl bg-muted px-4 py-3">
          <Text className="text-sm text-muted-foreground">
            Add items to reveal your category mix.
          </Text>
        </View>
      ) : null}
    </View>
  );
}
