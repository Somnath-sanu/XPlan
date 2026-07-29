import { useStore } from "@/store/store";
import { Item } from "@/types";
import { formatItemDateTime } from "@/utils";
import { FontAwesome6 } from "@expo/vector-icons";
import { useColorScheme } from "nativewind";
import { Pressable, Text, View } from "react-native";

const priorityPillBg = {
  low: "bg-priority-low",
  medium: "bg-priority-medium",
  high: "bg-priority-high",
};

const priorityPillText = {
  low: "text-priority-low-foreground",
  medium: "text-priority-medium-foreground",
  high: "text-priority-high-foreground",
};

const PendingItemCard = ({
  item,
  token,
}: {
  item: Item;
  token: string | null;
}) => {
  const { removeItem, updateQuantity, toggleCompleted, pendingIds } =
    useStore();
  const isPending = pendingIds.includes(item.id);
  const { colorScheme } = useColorScheme();
  const iconMuted = colorScheme === "dark" ? "#94a3b8" : "#64748b";
  const hasQuantity = item.quantity != null;

  return (
    <View
      className={`rounded-glass border border-glass-border/80 bg-glass/80 p-4 ${isPending ? "opacity-60" : ""}`}
    >
      <View className="flex-row items-start gap-3">
        <Pressable
          className="mt-1 size-6 items-center justify-center rounded-full border-2 border-primary/40 bg-glass"
          onPress={() => toggleCompleted(item.id, token)}
          disabled={isPending}
        />

        <View className="flex-1">
          <View className="flex-row items-center justify-between gap-2">
            <Text className="flex-1 text-base font-semibold text-card-foreground">
              {item.name}
            </Text>
            <View
              className={`rounded-full px-2.5 py-1 ${priorityPillBg[item.priority]}`}
            >
              <Text
                className={`text-[10px] font-bold uppercase ${priorityPillText[item.priority]}`}
              >
                {item.priority}
              </Text>
            </View>
          </View>

          <View className="mt-2 flex-row flex-wrap items-center gap-2">
            <View className="rounded-full bg-secondary/80 px-2.5 py-1">
              <Text className="text-xs font-semibold text-secondary-foreground">
                {item.category}
              </Text>
            </View>
            <Text className="text-xs text-muted-foreground">
              {formatItemDateTime(item.dueAt, item.createdAt)}
            </Text>
          </View>

          {hasQuantity ? (
            <View className="mt-3 flex-row items-center gap-2">
              <Pressable
                className="h-8 w-8 items-center justify-center rounded-xl border border-glass-border bg-muted/80"
                onPress={() =>
                  updateQuantity(
                    item.id,
                    Math.max(1, (item.quantity ?? 1) - 1),
                    token,
                  )
                }
                disabled={isPending}
              >
                <FontAwesome6 name="minus" size={12} color={iconMuted} />
              </Pressable>

              <Text className="min-w-9 text-center text-base font-semibold text-foreground">
                {item.quantity}
              </Text>

              <Pressable
                className="h-8 w-8 items-center justify-center rounded-xl border border-glass-border bg-muted/80"
                onPress={() =>
                  updateQuantity(item.id, (item.quantity ?? 0) + 1, token)
                }
                disabled={isPending}
              >
                <FontAwesome6 name="plus" size={12} color={iconMuted} />
              </Pressable>
            </View>
          ) : null}
        </View>

        <Pressable
          className="h-9 w-9 items-center justify-center rounded-xl bg-destructive"
          onPress={() => removeItem(item.id, token)}
          disabled={isPending}
        >
          <FontAwesome6 name="trash" size={13} color="#ef4444" />
        </Pressable>
      </View>
    </View>
  );
};

export default PendingItemCard;
