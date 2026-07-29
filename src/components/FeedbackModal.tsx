import { feedbackFormProps } from "@/lib/sentry-feedback";
import * as Sentry from "@sentry/react-native";
import { Modal, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type FeedbackModalProps = {
  visible: boolean;
  onClose: () => void;
  name?: string;
  email?: string;
};

/**
 * Renders Sentry's FeedbackWidget (docs sometimes call this FeedbackForm).
 * Pass real Clerk name/email via useSentryUser — in RN those values are
 * literal defaults used on submit (not property-name lookups).
 */
export default function FeedbackModal({
  visible,
  onClose,
  name,
  email,
}: FeedbackModalProps) {
  const insets = useSafeAreaInsets();

  if (!visible) return null;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View
        className="flex-1 bg-background"
        style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
      >
        <Sentry.FeedbackWidget
          key={`${name ?? ""}-${email ?? ""}-${String(visible)}`}
          {...feedbackFormProps}
          useSentryUser={{
            name: name ?? "",
            email: email ?? "",
          }}
          onFormClose={onClose}
          onFormSubmitted={onClose}
          onSubmitSuccess={onClose}
          onSubmitError={() => {
            // Keep the form open so the user can retry.
          }}
          onFormOpen={() => {}}
          onAddScreenshot={() => {}}
        />
      </View>
    </Modal>
  );
}
