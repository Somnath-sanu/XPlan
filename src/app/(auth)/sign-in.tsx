import { useSocialAuth } from "@/hooks/useSocialAuth";
import { Image } from "expo-image";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { FontAwesome } from "@expo/vector-icons";

export default function SignInScreen() {
  const { handleSocialAuth, loadingStrategy } = useSocialAuth();

  const isGoogleClicked = loadingStrategy === "oauth_google";
  const isGitHubClicked = loadingStrategy === "oauth_github";

  const isLoading = isGitHubClicked || isGoogleClicked;

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <View
        pointerEvents="none"
        className="absolute -left-16 top-8 h-56 w-56 rounded-full bg-glow/40"
      />
      <View
        pointerEvents="none"
        className="absolute right-[-74px] top-36 h-72 w-72 rounded-full bg-secondary/80"
      />

      <View className="px-6 pt-4">
        <View className="items-center">
          <Image
            source={require("../../../assets/images/xplan-logo.png")}
            style={{ width: 72, height: 72 }}
            contentFit="contain"
          />
          <Image
            source={require("../../../assets/images/xplan-wordmark.png")}
            style={{ width: 160, height: 40, marginTop: 8 }}
            contentFit="contain"
          />
          <Text className="mt-2 text-center text-sm text-muted-foreground">
            Plan smarter. Stay on track.
          </Text>
        </View>

        <View className="mt-6 overflow-hidden rounded-glass border border-glass-border/70 bg-glass/60 p-3">
          <Image
            source={require("../../../assets/images/auth-accent.png")}
            style={{ width: "100%", height: 220 }}
            contentFit="contain"
          />
        </View>
      </View>

      <View className="mt-6 flex-1 rounded-t-[32px] border border-glass-border/60 bg-card/95 px-6 pb-8 pt-6">
        <View className="self-center rounded-full bg-secondary px-3 py-1">
          <Text className="text-xs font-semibold uppercase tracking-[1px] text-secondary-foreground">
            Welcome Back
          </Text>
        </View>

        <Text className="mt-2 text-center text-sm leading-6 text-muted-foreground">
          Sign in with a social provider and jump into your XPlan board.
        </Text>

        <View className="mt-6">
          <Pressable
            className={`mb-3 h-14 flex-row items-center rounded-2xl border border-glass-border bg-glass/80 px-4 active:opacity-90 ${
              isLoading ? "opacity-70" : ""
            }`}
            disabled={isLoading}
            onPress={() => handleSocialAuth("oauth_google")}
          >
            <View className="h-8 w-8 items-center justify-center rounded-full bg-white">
              <Image
                source={require("../../../assets/images/google.png")}
                style={{ width: 20, height: 20 }}
              />
            </View>

            <Text className="ml-3 flex-1 text-lg font-semibold text-card-foreground">
              {isGoogleClicked
                ? "Connecting Google..."
                : "Continue with Google"}
            </Text>

            <FontAwesome name="angle-right" size={18} color="#64748b" />
          </Pressable>

          <Pressable
            className={`mb-3 h-14 flex-row items-center rounded-2xl border border-glass-border bg-glass/80 px-4 active:opacity-90 ${
              isLoading ? "opacity-70" : ""
            }`}
            disabled={isLoading}
            onPress={() => handleSocialAuth("oauth_github")}
          >
            <View className="h-8 w-8 items-center justify-center rounded-full bg-white">
              <FontAwesome name="github" size={24} color="#111" />
            </View>
            <Text className="ml-3 flex-1 text-lg font-semibold text-card-foreground">
              {isGitHubClicked
                ? "Connecting GitHub..."
                : "Continue with GitHub"}
            </Text>
            <FontAwesome name="angle-right" size={18} color="#64748b" />
          </Pressable>
        </View>

        <Text className="mt-3 text-center text-sm leading-5 text-muted-foreground">
          By continuing, you agree to our Terms and Privacy Policy.
        </Text>
      </View>
    </SafeAreaView>
  );
}
