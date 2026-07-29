import { useUser } from "@clerk/expo";
import * as Sentry from "@sentry/react-native";
import { useEffect } from "react";

/**
 * Keep Sentry's user in sync with Clerk.
 * FeedbackWidget reads `user.name` and `user.email` (not `username`).
 */
export default function SentryUserSync() {
  const { user } = useUser();

  useEffect(() => {
    if (!user) {
      Sentry.setUser(null);
      return;
    }

    const email = user.primaryEmailAddress?.emailAddress;
    const name =
      user.fullName ||
      user.firstName ||
      email?.split("@")[0] ||
      undefined;

    Sentry.setUser({
      id: user.id,
      email: email ?? undefined,
      name: name ?? undefined,
      username: name ?? undefined,
    });
  }, [user]);

  return null;
}
