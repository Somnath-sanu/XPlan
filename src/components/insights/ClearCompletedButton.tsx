import { useStore } from "@/store/store";
import { Pressable, Text } from "react-native";

export default function ClearCompletedButton({
  token,
}: {
  token: string | null;
}) {
  const { clearCompleted } = useStore();

  return (
    <Pressable
      className="rounded-2xl bg-primary py-3"
      onPress={() => clearCompleted(token)}
    >
      <Text className="text-center text-base font-semibold text-primary-foreground">
        Clear completed items
      </Text>
    </Pressable>
  );
}
