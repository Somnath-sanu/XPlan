import { useStore } from "@/store/store";
import { Priority } from "@/types";
import { FontAwesome6 } from "@expo/vector-icons";
import { useColorScheme } from "nativewind";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

const priorities: Priority[] = ["low", "medium", "high"];

const PlannerFormCard = ({ token }: { token: string | null }) => {
  const { error, addItem, isSubmitting } = useStore();
  const { colorScheme } = useColorScheme();
  const iconColor = colorScheme === "dark" ? "#94a3b8" : "#64748b";

  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState<string>("");
  const [category, setCategory] = useState<string>("");
  const [dueAt, setDueAt] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");

  const canCreate = name.trim().length > 0 && category.trim().length > 0;

  const handleQuantityChange = (value: string) => {
    setQuantity(value.replace(/[^0-9]/g, ""));
  };

  const parseDueAt = (value: string): string | null => {
    const trimmed = value.trim();
    if (!trimmed) return null;
    const parsed = new Date(trimmed);
    if (Number.isNaN(parsed.getTime())) return null;
    return parsed.toISOString();
  };

  const createItem = async () => {
    const parsedQuantity = quantity ? parseInt(quantity, 10) : null;

    await addItem(
      {
        name: name.trim(),
        category: category.trim(),
        priority,
        quantity: parsedQuantity,
        dueAt: parseDueAt(dueAt),
      },
      token,
    );

    setName("");
    setQuantity("");
    setCategory("");
    setDueAt("");
    setPriority("medium");
  };

  return (
    <View className="rounded-glass border border-glass-border/80 bg-glass/80 p-4">
      <Text className="text-sm font-semibold text-foreground">Task name</Text>
      <View className="mt-2 flex-row items-center rounded-2xl border border-glass-border bg-muted/70 px-4 py-3">
        <FontAwesome6 name="pen" size={13} color={iconColor} />
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Ex: Go to the gym"
          className="ml-3 flex-1 text-base text-foreground"
          placeholderTextColor={iconColor}
        />
      </View>

      <Text className="mt-4 text-sm font-semibold text-foreground">
        Quantity (Optional)
      </Text>
      <View className="mt-2 flex-row items-center rounded-2xl border border-glass-border bg-muted/70 px-4 py-3">
        <FontAwesome6 name="hashtag" size={13} color={iconColor} />
        <TextInput
          value={quantity}
          onChangeText={handleQuantityChange}
          keyboardType="number-pad"
          placeholder="Leave empty for reminders"
          placeholderTextColor={iconColor}
          className="ml-3 flex-1 text-base text-foreground"
        />
      </View>

      <Text className="mt-4 text-sm font-semibold text-foreground">
        Category
      </Text>
      <View className="mt-2 flex-row items-center rounded-2xl border border-glass-border bg-muted/70 px-4 py-3">
        <FontAwesome6 name="tag" size={13} color={iconColor} />
        <TextInput
          value={category}
          onChangeText={setCategory}
          placeholder="Ex: Gym, Work, Travel"
          className="ml-3 flex-1 text-base text-foreground"
          placeholderTextColor={iconColor}
        />
      </View>

      <Text className="mt-4 text-sm font-semibold text-foreground">
        Due date / time (Optional)
      </Text>
      <View className="mt-2 flex-row items-center rounded-2xl border border-glass-border bg-muted/70 px-4 py-3">
        <FontAwesome6 name="calendar" size={13} color={iconColor} />
        <TextInput
          value={dueAt}
          onChangeText={setDueAt}
          placeholder="2026-07-30 18:30"
          className="ml-3 flex-1 text-base text-foreground"
          placeholderTextColor={iconColor}
        />
      </View>

      <Text className="mt-4 text-sm font-semibold text-foreground">
        Priority
      </Text>
      <View className="mt-2 flex-row gap-2">
        {priorities.map((option) => {
          const active = option === priority;
          const icon =
            option === "high"
              ? "bolt"
              : option === "medium"
                ? "compass"
                : "seedling";
          return (
            <Pressable
              key={option}
              onPress={() => setPriority(option)}
              className={`flex-1 flex-row items-center justify-center gap-2 rounded-2xl py-2.5 ${
                active ? "bg-primary" : "bg-secondary/80"
              }`}
            >
              <FontAwesome6
                name={icon}
                size={12}
                color={active ? "#ffffff" : iconColor}
              />
              <Text
                className={`text-sm font-semibold capitalize ${
                  active
                    ? "text-primary-foreground"
                    : "text-secondary-foreground"
                }`}
              >
                {option}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Pressable
        className={`mt-5 flex-row items-center justify-center rounded-2xl py-3 ${
          canCreate && !isSubmitting ? "bg-primary" : "bg-muted"
        }`}
        onPress={createItem}
        disabled={!canCreate || isSubmitting}
      >
        <FontAwesome6
          name="plus"
          size={14}
          color={canCreate && !isSubmitting ? "#ffffff" : iconColor}
        />
        <Text
          className={`ml-2 text-base font-semibold ${
            canCreate && !isSubmitting
              ? "text-primary-foreground"
              : "text-muted-foreground"
          }`}
        >
          {isSubmitting ? "Adding..." : "Add to board"}
        </Text>
      </Pressable>

      {error ? (
        <View className="mt-3 rounded-2xl border border-destructive bg-destructive px-3 py-2">
          <Text className="text-center text-sm uppercase text-destructive-foreground">
            {error}
          </Text>
        </View>
      ) : null}
    </View>
  );
};
export default PlannerFormCard;
