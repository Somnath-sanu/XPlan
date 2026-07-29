import { useStore } from "@/store/store";
import { Pressable, Text } from "react-native";

export default function ClearCompletedButton({
  token,
}: {
  token: string | null;
}) {
  const { clearCompleted, isSubmitting } = useStore();

  return (
    <Pressable
      className={`rounded-2xl py-3.5 ${isSubmitting ? "bg-muted" : "bg-primary"}`}
      onPress={() => clearCompleted(token)}
      disabled={isSubmitting}
    >
      <Text
        className={`text-center text-base font-semibold ${
          isSubmitting ? "text-muted-foreground" : "text-primary-foreground"
        }`}
      >
        {isSubmitting ? "Clearing..." : "Clear completed tasks"}
      </Text>
    </Pressable>
  );
}
