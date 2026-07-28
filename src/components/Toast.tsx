import { useStore } from "@/store/store";
import { useEffect, useRef } from "react";
import { Animated, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Toast() {
  const { toast, clearToast } = useStore();
  const insets = useSafeAreaInsets();
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (toast) {
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.delay(2800),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start(() => clearToast());
    }
  }, [toast]);

  if (!toast) return null;

  const isError = toast.type === "error";

  return (
    <Animated.View
      className={`absolute left-4 right-4 rounded-2xl border px-4 py-3 shadow-lg ${
        isError
          ? "border-destructive bg-destructive"
          : "border-border bg-card"
      }`}
      style={{
        bottom: insets.bottom + 80,
        opacity,
        transform: [
          {
            translateY: opacity.interpolate({
              inputRange: [0, 1],
              outputRange: [20, 0],
            }),
          },
        ],
      }}
    >
      <Text
        className={`text-center text-sm font-semibold ${
          isError ? "text-destructive-foreground" : "text-card-foreground"
        }`}
      >
        {toast.message}
      </Text>
    </Animated.View>
  );
}
