import { useAuth } from "@clerk/expo";
import { Redirect, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";

/**
 * Deep-link landing page after OAuth.
 * Do NOT immediately bounce unsigned users to sign-in — session activation
 * can lag a tick behind the redirect, which caused "sign in twice" behavior.
 */
const SSOCallbackScreen = () => {
  const { isSignedIn, isLoaded } = useAuth();
  const router = useRouter();
  const [timedOut, setTimedOut] = useState(false);

  useEffect(() => {
    if (!isLoaded) return;

    if (isSignedIn) {
      router.replace("/");
      return;
    }

    const timer = setTimeout(() => setTimedOut(true), 2500);
    return () => clearTimeout(timer);
  }, [isLoaded, isSignedIn, router]);

  if (!isLoaded || (!isSignedIn && !timedOut)) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator size="large" color="#0EA5E9" />
      </View>
    );
  }

  if (isSignedIn) {
    return <Redirect href="/" />;
  }

  return <Redirect href="/(auth)/sign-in" />;
};

export default SSOCallbackScreen;
