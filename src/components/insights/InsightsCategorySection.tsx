import { useStore } from "@/store/store";
import { formatItemDateTime } from "@/utils";
import { FontAwesome6 } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useColorScheme } from "nativewind";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

const palette = [
  "#38bdf8",
  "#818cf8",
  "#34d399",
  "#fbbf24",
  "#f472b6",
  "#2dd4bf",
  "#a78bfa",
];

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
  const [expanded, setExpanded] = useState<string | null>(null);
  const { colorScheme } = useColorScheme();
  const chevron = colorScheme === "dark" ? "#cbd5e1" : "#475569";

  const categories = items.reduce<Record<string, number>>((acc, item) => {
    acc[item.category] = (acc[item.category] ?? 0) + 1;
    return acc;
  }, {});
  const categoryEntries = Object.entries(categories).sort(
    (a, b) => b[1] - a[1],
  );

  return (
    <View className="rounded-glass border border-glass-border/80 bg-glass/80 p-4">
      <View className="mb-3 flex-row items-center gap-3">
        <Image
          source={require("../../../assets/images/insights-decor.png")}
          style={{ width: 44, height: 44 }}
          contentFit="contain"
        />
        <View className="flex-1">
          <Text className="text-sm font-semibold text-foreground">
            Tasks by category
          </Text>
          <Text className="text-xs uppercase tracking-[1px] text-muted-foreground">
            {categoryEntries.length} groups · tap to expand
          </Text>
        </View>
      </View>

      {categoryEntries.map(([category, count]) => {
        const widthPercent = total
          ? Math.max(10, Math.round((count / total) * 100))
          : 10;
        const isOpen = expanded === category;
        const categoryItems = items.filter(
          (item) => item.category === category,
        );

        return (
          <View key={category} className="mt-3">
            <Pressable
              onPress={() => setExpanded(isOpen ? null : category)}
              className="rounded-2xl border border-glass-border/60 bg-muted/40 px-3 py-3"
            >
              <View className="mb-2 flex-row items-center justify-between">
                <Text className="text-sm font-medium text-foreground">
                  {category}
                </Text>
                <View className="flex-row items-center gap-2">
                  <Text className="text-sm text-muted-foreground">{count}</Text>
                  <FontAwesome6
                    name={isOpen ? "chevron-up" : "chevron-down"}
                    size={11}
                    color={chevron}
                  />
                </View>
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
            </Pressable>

            {isOpen ? (
              <View className="mt-2 gap-2 rounded-2xl border border-glass-border/50 bg-background/50 p-3">
                {categoryItems.map((item) => (
                  <View
                    key={item.id}
                    className="flex-row items-start justify-between gap-2"
                  >
                    <View className="flex-1">
                      <Text
                        className={`text-sm font-medium ${
                          item.completed
                            ? "text-muted-foreground line-through"
                            : "text-foreground"
                        }`}
                      >
                        {item.name}
                      </Text>
                      <Text className="mt-0.5 text-xs text-muted-foreground">
                        {formatItemDateTime(item.dueAt, item.createdAt)}
                        {item.quantity != null ? ` · qty ${item.quantity}` : ""}
                      </Text>
                    </View>
                    <Text className="text-[10px] font-bold uppercase text-muted-foreground">
                      {item.priority}
                    </Text>
                  </View>
                ))}
              </View>
            ) : null}
          </View>
        );
      })}

      {categoryEntries.length === 0 ? (
        <View className="mt-3 rounded-2xl bg-muted px-4 py-3">
          <Text className="text-sm text-muted-foreground">
            Add tasks to reveal your category mix.
          </Text>
        </View>
      ) : null}
    </View>
  );
}
