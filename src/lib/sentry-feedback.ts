import * as Sentry from "@sentry/react-native";
import * as ExpoImagePicker from "expo-image-picker";

/**
 * Expo's ImagePickerAsset.fileName can be `null`; Sentry's adapter type only
 * allows `string | undefined`. Normalize so the integration accepts it.
 */
export const sentryImagePicker = {
  launchImageLibraryAsync: async (options?: {
    mediaTypes?: "images"[];
    base64?: boolean;
  }) => {
    const result = await ExpoImagePicker.launchImageLibraryAsync({
      mediaTypes: options?.mediaTypes ?? ["images"],
      base64: options?.base64 ?? true,
    });

    if (result.canceled || !result.assets) {
      return { assets: undefined };
    }

    return {
      assets: result.assets.map((asset) => ({
        uri: asset.uri,
        base64: asset.base64 ?? undefined,
        fileName: asset.fileName ?? undefined,
      })),
    };
  },
};

/** XPlan brand colors aligned with global.css / NativeWind theme. */
const LIGHT = {
  background: "#FFFFFF",
  foreground: "#0F172A",
  border: "#D4E0EB",
  primary: "#0EA5E9",
  primaryForeground: "#FFFFFF",
} as const;

const DARK = {
  background: "#141C2B",
  foreground: "#F1F5F9",
  border: "#3D4B5C",
  primary: "#38BDF8",
  primaryForeground: "#0C1222",
} as const;

/** Shared copy + behavior for FeedbackWidget (RN name for docs' FeedbackForm). */
export const feedbackFormProps = {
  showBranding: false,
  showName: false,
  showEmail: false,
  isNameRequired: false,
  isEmailRequired: false,
  shouldValidateEmail: false,
  enableScreenshot: true,
  // Take-screenshot uses Sentry's global widget manager; we render our own
  // FeedbackWidget, so gallery attach is the reliable path.
  enableTakeScreenshot: false,
  imagePicker: sentryImagePicker,
  formTitle: "Send Feedback",
  submitButtonLabel: "Send Feedback",
  cancelButtonLabel: "Cancel",
  addScreenshotButtonLabel: "Add screenshot",
  removeScreenshotButtonLabel: "Remove screenshot",
  captureScreenshotButtonLabel: "Capture screen",
  nameLabel: "Name",
  namePlaceholder: "Your name",
  emailLabel: "Email",
  emailPlaceholder: "you@example.com",
  messageLabel: "Your feedback",
  messagePlaceholder: "Share a bug, idea, or anything we can improve…",
  isRequiredLabel: "(required)",
  successMessageText: "Thanks for your feedback!",
  errorTitle: "Couldn't send",
  formError: "Please fill out all required fields.",
  emailError: "Please enter a valid email address.",
  captureScreenshotError: "Couldn't capture screenshot. Please try again.",
  genericError: "Unable to send feedback. Please try again.",
} as const;

/** Keeps light/dark theme for FeedbackWidget via feedbackIntegration. */
export function createFeedbackIntegration() {
  return Sentry.feedbackIntegration({
    colorScheme: "system",
    ...feedbackFormProps,
    themeLight: {
      background: LIGHT.background,
      foreground: LIGHT.foreground,
      accentBackground: LIGHT.primary,
      accentForeground: LIGHT.primaryForeground,
      border: LIGHT.border,
      feedbackIcon: LIGHT.primary,
    },
    themeDark: {
      background: DARK.background,
      foreground: DARK.foreground,
      accentBackground: DARK.primary,
      accentForeground: DARK.primaryForeground,
      border: DARK.border,
      feedbackIcon: DARK.primary,
    },
  });
}
