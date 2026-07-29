import TabScreenBackground from "@/components/TabScreenBackground";
import { useSessionToken } from "@/lib/use-session-token";
import { useStore } from "@/store/store";
import { generateAPIUrl } from "@/utils";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { fetch as expoFetch } from "expo/fetch";
import { useMemo, useState } from "react";
import {
  KeyboardAwareScrollView,
  KeyboardStickyView,
} from "react-native-keyboard-controller";
import { Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const COMPOSER_OFFSET = 72;

function friendlyChatError(error: Error): string {
  const message = error.message?.trim() || "";
  if (
    !message ||
    message.includes("<!DOCTYPE") ||
    message.includes("<html") ||
    message.includes("<pre>") ||
    message.length > 180
  ) {
    return "Something went wrong. Please try again.";
  }
  return message;
}

export default function AIPlanScreen() {
  const [input, setInput] = useState("");
  const { token } = useSessionToken();
  const { loadItems } = useStore();

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        fetch: expoFetch as unknown as typeof globalThis.fetch,
        api: generateAPIUrl("/api/chat"),
        prepareSendMessagesRequest: ({
          headers,
          body,
          messages,
          id,
          trigger,
          messageId,
        }) => ({
          body: {
            ...(body ?? {}),
            id,
            messages,
            trigger,
            messageId,
          },
          headers: {
            ...(headers as Record<string, string> | undefined),
            Authorization: token ? `Bearer ${token}` : "",
          },
        }),
      }),
    [token],
  );

  const { messages, error, status, sendMessage } = useChat({
    transport,
    onError: (err) => console.error(err, "CHAT_ERROR"),
    onFinish: async () => {
      if (token) {
        try {
          await loadItems(token);
        } catch (e) {
          console.error("Failed to refresh items after plan:", e);
        }
      }
    },
  });

  const isLoading = status === "submitted" || status === "streaming";

  const handleSubmit = () => {
    const text = input.trim();
    if (!text || isLoading || !token) return;
    sendMessage({ text });
    setInput("");
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <View className="flex-1 bg-background">
        <KeyboardAwareScrollView
          className="flex-1"
          contentContainerStyle={{
            padding: 20,
            gap: 14,
            paddingBottom: COMPOSER_OFFSET + 16,
          }}
          contentInsetAdjustmentBehavior="automatic"
          keyboardShouldPersistTaps="handled"
          bottomOffset={COMPOSER_OFFSET + 12}
          showsVerticalScrollIndicator={false}
        >
          <TabScreenBackground />

          {messages.length === 0 && !isLoading && (
            <View className="rounded-glass border border-glass-border/80 bg-glass/80 p-5">
              <Text className="text-xs font-semibold uppercase tracking-[1.2px] text-muted-foreground">
                XPlan AI
              </Text>
              <Text className="mt-1 text-2xl font-bold text-foreground">
                What are you planning?
              </Text>
              <Text className="mt-2 text-sm leading-5 text-muted-foreground">
                Tell me about a trip, movie night, or anything coming up — I will
                build a checklist so you do not forget the little things.
              </Text>
              <Text className="mt-4 text-xs text-muted-foreground">
                Example: &quot;Tomorrow I&apos;m going on a Kerala trip for 3
                days&quot;
              </Text>
            </View>
          )}

          {error && (
            <View className="rounded-2xl border border-destructive/40 bg-destructive/15 px-4 py-3">
              <Text className="text-sm font-semibold text-destructive">
                {friendlyChatError(error)}
              </Text>
            </View>
          )}

          {messages.map((message) => {
            if (message.role === "user") {
              const textPart = message.parts.find((p) => p.type === "text");
              if (!textPart) return null;
              return (
                <View
                  key={message.id}
                  className="self-end rounded-2xl bg-primary px-4 py-3"
                  style={{ maxWidth: "80%" }}
                >
                  <Text className="text-sm text-primary-foreground">
                    {(textPart as { text: string }).text}
                  </Text>
                </View>
              );
            }

            return (
              <View key={message.id} className="gap-3">
                {message.parts.map((part, i) => {
                  if (part.type === "text" && (part as { text: string }).text) {
                    return (
                      <View
                        key={`${message.id}-text-${i}`}
                        className="rounded-glass border border-glass-border/80 bg-glass/80 p-4"
                      >
                        <Text className="text-sm leading-6 text-card-foreground">
                          {(part as { text: string }).text}
                        </Text>
                      </View>
                    );
                  }

                  if (part.type === "tool-createPlanItem") {
                    const invocation = part as {
                      state: string;
                      output?: { id: string; name: string; category: string };
                    };

                    if (
                      invocation.state === "output-available" &&
                      invocation.output
                    ) {
                      return (
                        <View
                          key={`${message.id}-tool-${i}`}
                          className="flex-row items-center gap-3 rounded-2xl border border-glass-border/70 bg-secondary/70 px-4 py-3"
                        >
                          <View className="size-6 items-center justify-center rounded-full bg-primary">
                            <Text className="text-xs font-bold text-primary-foreground">
                              ✓
                            </Text>
                          </View>
                          <View className="flex-1">
                            <Text className="text-sm font-semibold text-card-foreground">
                              {invocation.output.name}
                            </Text>
                            <Text className="text-xs text-muted-foreground">
                              {invocation.output.category}
                            </Text>
                          </View>
                        </View>
                      );
                    }

                    if (
                      invocation.state === "input-available" ||
                      invocation.state === "input-streaming"
                    ) {
                      return (
                        <View
                          key={`${message.id}-tool-pending-${i}`}
                          className="flex-row items-center gap-3 rounded-2xl border border-glass-border/70 bg-secondary/70 px-4 py-3"
                        >
                          <View className="size-6 items-center justify-center rounded-full bg-muted">
                            <Text className="text-xs text-muted-foreground">
                              ...
                            </Text>
                          </View>
                          <Text className="text-sm text-muted-foreground">
                            Adding to checklist...
                          </Text>
                        </View>
                      );
                    }
                  }

                  return null;
                })}
              </View>
            );
          })}

          {isLoading && (
            <View className="flex-row items-center gap-2 px-1">
              <View className="size-2 animate-pulse rounded-full bg-primary" />
              <View className="size-2 animate-pulse rounded-full bg-primary" />
              <View className="size-2 animate-pulse rounded-full bg-primary" />
              <Text className="ml-1 text-sm text-muted-foreground">
                Building your checklist...
              </Text>
            </View>
          )}
        </KeyboardAwareScrollView>

        <KeyboardStickyView offset={{ closed: 0, opened: 0 }}>
          <View className="flex-row items-center gap-2 border-t border-glass-border bg-glass/95 px-4 py-3">
            <TextInput
              value={input}
              onChangeText={setInput}
              placeholder="Describe your plan..."
              placeholderTextColor="#94a3b8"
              className="flex-1 rounded-2xl border border-glass-border bg-muted/80 px-4 py-3 text-base text-foreground"
              onSubmitEditing={handleSubmit}
              returnKeyType="send"
            />
            <Pressable
              onPress={handleSubmit}
              disabled={!input.trim() || isLoading || !token}
              className={`rounded-2xl px-4 py-3 ${
                input.trim() && !isLoading && token ? "bg-primary" : "bg-muted"
              }`}
            >
              <Text
                className={`text-base font-semibold ${
                  input.trim() && !isLoading && token
                    ? "text-primary-foreground"
                    : "text-muted-foreground"
                }`}
              >
                Send
              </Text>
            </Pressable>
          </View>
        </KeyboardStickyView>
      </View>
    </SafeAreaView>
  );
}
