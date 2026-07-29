import FeedbackModal from "@/components/FeedbackModal";
import { FontAwesome6 } from "@expo/vector-icons";
import { useUser } from "@clerk/expo";
import * as Sentry from "@sentry/react-native";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

export default function ReportBugButton() {
  const { user } = useUser();
  const [open, setOpen] = useState(false);

  const email = user?.primaryEmailAddress?.emailAddress;
  const name =
    user?.fullName || user?.firstName || email?.split("@")[0] || undefined;

  const openFeedback = () => {
    if (user) {
      Sentry.setUser({
        id: user.id,
        name,
        email,
        username: name,
      });
    }
    // Clear any previous draft from Sentry's static form cache.
    Sentry.FeedbackWidget.reset();
    setOpen(true);
  };

  return (
    <>
      <Pressable
        onPress={openFeedback}
        className="flex-row items-center gap-3 rounded-glass border border-glass-border/80 bg-glass/80 px-4 py-4 active:opacity-80"
        accessibilityRole="button"
        accessibilityLabel="Send feedback"
      >
        <View className="size-10 items-center justify-center rounded-xl bg-primary/15">
          <FontAwesome6 name="message" size={16} color="#0EA5E9" />
        </View>
        <View className="flex-1">
          <Text className="text-base font-semibold text-foreground">
            Send feedback
          </Text>
          <Text className="mt-0.5 text-sm text-muted-foreground">
            Bugs, ideas, or anything we can improve
          </Text>
        </View>
        <FontAwesome6 name="chevron-right" size={12} color="#94a3b8" />
      </Pressable>

      <FeedbackModal
        visible={open}
        onClose={() => setOpen(false)}
        name={name}
        email={email}
      />
    </>
  );
}
