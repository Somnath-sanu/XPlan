import TabScreenBackground from "@/components/TabScreenBackground";
import { View } from "react-native";

function Bone({ className = "" }: { className?: string }) {
  return (
    <View className={`animate-pulse rounded-2xl bg-muted/80 ${className}`} />
  );
}

function ItemCardSkeleton() {
  return (
    <View className="rounded-glass border border-glass-border/80 bg-glass/80 p-4">
      <View className="flex-row items-start gap-3">
        <Bone className="mt-1 size-6 rounded-full" />
        <View className="flex-1 gap-2">
          <View className="flex-row items-center justify-between gap-2">
            <Bone className="h-5 flex-1" />
            <Bone className="h-6 w-16 rounded-full" />
          </View>
          <View className="flex-row items-center gap-2">
            <Bone className="h-5 w-20 rounded-full" />
            <Bone className="h-4 w-24" />
          </View>
          <Bone className="mt-1 h-8 w-28" />
        </View>
        <Bone className="h-9 w-9 rounded-xl" />
      </View>
    </View>
  );
}

export default function ListSkeleton() {
  return (
    <View className="flex-1 bg-background px-5 pb-8 pt-6" style={{ gap: 14 }}>
      <TabScreenBackground />

      <View className="flex-row gap-2">
        <Bone className="h-9 w-16 rounded-full" />
        <Bone className="h-9 w-20 rounded-full" />
        <Bone className="h-9 w-24 rounded-full" />
      </View>

      <View className="overflow-hidden rounded-glass border border-primary/20 bg-primary/80 p-5">
        <Bone className="h-3 w-14 bg-white/25" />
        <Bone className="mt-3 h-8 w-48 bg-white/30" />
        <Bone className="mt-2 h-4 w-36 bg-white/20" />
        <Bone className="mt-4 h-2 w-full rounded-full bg-white/25" />
      </View>

      <View className="flex-row items-center justify-between px-1">
        <Bone className="h-4 w-24" />
        <Bone className="h-4 w-16" />
      </View>

      <ItemCardSkeleton />
      <ItemCardSkeleton />
      <ItemCardSkeleton />
      <ItemCardSkeleton />
    </View>
  );
}
