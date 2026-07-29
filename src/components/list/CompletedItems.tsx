import { useStore } from "@/store/store";
import { Item } from "@/types";
import { FontAwesome6 } from "@expo/vector-icons";
import { useColorScheme } from "nativewind";
import { Pressable, Text, View } from "react-native";

const CompletedItems = ({
  token,
  itemsOverride,
}: {
  token: string | null;
  itemsOverride?: Item[];
}) => {
  const { removeItem, toggleCompleted, items, pendingIds } = useStore();
  const completedItems =
    itemsOverride ?? items.filter((item) => item.completed);
  const { colorScheme } = useColorScheme();
  const trashColor = colorScheme === "dark" ? "#f87171" : "#ef4444";

  if (!completedItems.length) return null;

  return (
    <View className="mt-3 rounded-glass border border-glass-border/80 bg-secondary/60 p-4">
      <Text className="text-xs font-semibold uppercase tracking-[1px] text-secondary-foreground">
        Completed
      </Text>

      {completedItems.map((item) => {
        const isPending = pendingIds.includes(item.id);

        return (
          <View
            key={item.id}
            className={`mt-3 flex-row items-center justify-between rounded-2xl border border-glass-border/60 bg-glass/70 px-3 py-2 ${isPending ? "opacity-60" : ""}`}
          >
            <View className="flex-row items-center gap-2 flex-1 pr-2">
              <Pressable
                onPress={() => toggleCompleted(item.id, token)}
                className="h-6 w-6 items-center justify-center rounded-full bg-primary"
                disabled={isPending}
              >
                <FontAwesome6 name="check" size={12} color="#ffffff" />
              </Pressable>
              <Text className="flex-1 text-base text-muted-foreground line-through">
                {item.name}
              </Text>
            </View>

            <Pressable
              onPress={() => removeItem(item.id, token)}
              className="h-8 w-8 items-center justify-center rounded-xl bg-destructive"
              disabled={isPending}
            >
              <FontAwesome6 name="trash" size={12} color={trashColor} />
            </Pressable>
          </View>
        );
      })}
    </View>
  );
};
export default CompletedItems;
