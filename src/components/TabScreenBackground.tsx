import { View } from "react-native";

export default function TabScreenBackground() {
  return (
    <>
      <View
        pointerEvents="none"
        className="absolute -left-24 -top-10 h-64 w-64 rounded-full bg-glow/35"
      />
      <View
        pointerEvents="none"
        className="absolute right-[-80px] top-20 h-72 w-72 rounded-full bg-secondary/70"
      />
      <View
        pointerEvents="none"
        className="absolute bottom-32 left-10 h-40 w-40 rounded-full bg-accent/40"
      />
    </>
  );
}
