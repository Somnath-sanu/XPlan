import CategoryFilter from "@/components/list/CategoryFilter";
import CompletedItems from "@/components/list/CompletedItems";
import ListHeroCard from "@/components/list/ListHeroCard";
import ListSkeleton from "@/components/list/ListSkeleton";
import PendingItemCard from "@/components/list/PendingItemCard";
import TabScreenBackground from "@/components/TabScreenBackground";
import { useSessionToken } from "@/lib/use-session-token";
import { useStore } from "@/store/store";
import { Image } from "expo-image";
import { useMemo, useState } from "react";
import { FlatList, Text, View } from "react-native";

export default function ListScreen() {
  const { items, isLoading, hasHydrated } = useStore();
  const { token, isReady } = useSessionToken();
  const [category, setCategory] = useState("All");

  const showSkeleton = !isReady || isLoading || !hasHydrated;

  const categories = useMemo(
    () =>
      Array.from(new Set(items.map((item) => item.category))).sort((a, b) =>
        a.localeCompare(b),
      ),
    [items],
  );

  const filteredItems =
    category === "All"
      ? items
      : items.filter((item) => item.category === category);

  const pendingItems = filteredItems.filter((item) => !item.completed);
  const completedForFilter = filteredItems.filter((item) => item.completed);

  if (showSkeleton) {
    return <ListSkeleton />;
  }

  return (
    <FlatList
      className="flex-1 bg-background"
      data={pendingItems}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <PendingItemCard item={item} token={token} />}
      contentContainerStyle={{ padding: 20, gap: 14, flexGrow: 1 }}
      contentInsetAdjustmentBehavior="automatic"
      ListHeaderComponent={
        <View style={{ gap: 14, paddingTop: 25 }}>
          <TabScreenBackground />
          <CategoryFilter
            categories={categories}
            selected={category}
            onSelect={setCategory}
          />
          <ListHeroCard />
          <View className="flex-row items-center justify-between px-1">
            <Text className="text-xs font-semibold uppercase tracking-[1px] text-muted-foreground">
              {category === "All" ? "All tasks" : category}
            </Text>
            <Text className="text-sm text-muted-foreground">
              {pendingItems.length} active
            </Text>
          </View>
        </View>
      }
      ListEmptyComponent={
        <View className="items-center rounded-glass border border-glass-border/70 bg-glass/70 px-6 py-10">
          <Image
            source={require("../../../assets/images/list-empty.png")}
            style={{ width: 140, height: 140 }}
            contentFit="contain"
          />
          <Text className="mt-4 text-center text-base font-semibold text-foreground">
            No tasks here yet
          </Text>
          <Text className="mt-1 text-center text-sm text-muted-foreground">
            Add a reminder from Planner or let AI Plan build a checklist.
          </Text>
        </View>
      }
      ListFooterComponent={
        completedForFilter.length ? (
          <CompletedItems
            token={token}
            itemsOverride={
              category === "All" ? undefined : completedForFilter
            }
          />
        ) : null
      }
    />
  );
}
