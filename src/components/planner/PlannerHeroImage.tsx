import { LinearGradient } from "expo-linear-gradient";
import { Image, View } from "react-native";

const PlannerHeroImage = () => {
  return (
    <View className="overflow-hidden rounded-glass border border-glass-border/80 bg-glass/70">
      <Image
        source={require("../../../assets/images/planner-hero.png")}
        className="h-56 w-full"
        resizeMode="contain"
      />
      <LinearGradient
        pointerEvents="none"
        colors={["rgba(14,165,233,0.25)", "transparent"]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={{ position: "absolute", top: 0, left: 0, right: 0, height: 72 }}
      />
      <LinearGradient
        pointerEvents="none"
        colors={["transparent", "rgba(14,165,233,0.2)"]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 72,
        }}
      />
    </View>
  );
};
export default PlannerHeroImage;
