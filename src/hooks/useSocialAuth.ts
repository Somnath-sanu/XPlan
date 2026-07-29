import { useSSO } from "@clerk/expo";
import * as AuthSession from "expo-auth-session";
import { useRouter } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { useState } from "react";
import { Alert } from "react-native";

WebBrowser.maybeCompleteAuthSession();

export const useSocialAuth = () => {
  const [loadingStrategy, setLoadingStrategy] = useState<string | null>(null);
  const { startSSOFlow } = useSSO();
  const router = useRouter();

  const handleSocialAuth = async (
    strategy: "oauth_google" | "oauth_github",
  ) => {
    if (loadingStrategy) {
      return;
    }

    setLoadingStrategy(strategy);

    try {
      await WebBrowser.warmUpAsync();

      const redirectUrl = AuthSession.makeRedirectUri({
        scheme: "grocify",
        path: "sso-callback",
      });

      const { setActive, createdSessionId, signIn, signUp } =
        await startSSOFlow({
          strategy,
          redirectUrl,
        });

      if (createdSessionId && setActive) {
        await setActive({ session: createdSessionId });
        router.replace("/");
        return;
      }

      // First-time OAuth can finish as sign-up without createdSessionId yet
      if (signUp?.status === "complete" && signUp.createdSessionId && setActive) {
        await setActive({ session: signUp.createdSessionId });
        router.replace("/");
        return;
      }

      if (signIn?.status === "complete" && signIn.createdSessionId && setActive) {
        await setActive({ session: signIn.createdSessionId });
        router.replace("/");
        return;
      }

      Alert.alert(
        "Sign-in incomplete",
        "Sign-in did not complete. Please try again.",
      );
    } catch (error) {
      console.log("Error in social auth:", error);
      Alert.alert("Error", "Failed to sign in. Please try again.");
    } finally {
      setLoadingStrategy(null);
      try {
        await WebBrowser.coolDownAsync();
      } catch {
        // ignore
      }
    }
  };

  return { handleSocialAuth, loadingStrategy };
};
