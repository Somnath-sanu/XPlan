/**
 * Lightweight server-side Sentry helpers for Expo API routes.
 *
 * Do NOT use `@sentry/node` here — its `require-in-the-middle` hooks break
 * Expo Router's Metro API server (routes-manifest / chalk require crashes).
 *
 * Full Vercel AI auto-instrumentation needs a standalone Node process.
 * Here we only report exceptions via Sentry's HTTP ingest API.
 */

type SentryUser = { id?: string; email?: string; username?: string };

let conversationId: string | null = null;
let user: SentryUser | null = null;

function getDsn(): string | undefined {
  return process.env.SENTRY_DSN || process.env.EXPO_PUBLIC_SENTRY_DSN || undefined;
}

function parseDsn(dsn: string): {
  publicKey: string;
  host: string;
  projectId: string;
} | null {
  try {
    const url = new URL(dsn);
    const projectId = url.pathname.replace(/^\//, "").split("/")[0];
    const publicKey = url.username;
    if (!projectId || !publicKey) return null;
    return { publicKey, host: url.host, projectId };
  } catch {
    return null;
  }
}

async function sendEvent(payload: Record<string, unknown>) {
  const dsn = getDsn();
  if (!dsn) return;

  const parsed = parseDsn(dsn);
  if (!parsed) return;

  const endpoint = `https://${parsed.host}/api/${parsed.projectId}/store/`;

  try {
    await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Sentry-Auth": [
          "Sentry sentry_version=7",
          `sentry_client=xplan-expo-api/1.0`,
          `sentry_key=${parsed.publicKey}`,
        ].join(", "),
      },
      body: JSON.stringify(payload),
    });
  } catch (err) {
    console.error("[sentry] failed to send event", err);
  }
}

export function initServerSentry() {
  // Intentionally empty — no require hooks.
}

export const Sentry = {
  setUser(next: SentryUser | null) {
    user = next;
  },

  setConversationId(id: string | null) {
    conversationId = id;
  },

  async withIsolationScope<T>(fn: () => Promise<T>): Promise<T> {
    const prevUser = user;
    const prevConversation = conversationId;
    try {
      return await fn();
    } finally {
      user = prevUser;
      conversationId = prevConversation;
    }
  },

  async startSpan<T>(
    _options: {
      op?: string;
      name?: string;
      attributes?: Record<string, string | number | boolean>;
    },
    fn: () => Promise<T>,
  ): Promise<T> {
    // Spans without OpenTelemetry hooks — timing only for now.
    return fn();
  },

  captureException(error: unknown) {
    const err = error instanceof Error ? error : new Error(String(error));
    console.error("[sentry]", err);

    void sendEvent({
      event_id: crypto.randomUUID().replace(/-/g, ""),
      timestamp: Date.now() / 1000,
      platform: "node",
      level: "error",
      server_name: "expo-api",
      transaction: "POST /api/chat",
      exception: {
        values: [
          {
            type: err.name,
            value: err.message,
            stacktrace: err.stack
              ? {
                  frames: err.stack
                    .split("\n")
                    .slice(1)
                    .map((line) => ({ filename: line.trim() })),
                }
              : undefined,
          },
        ],
      },
      user: user ?? undefined,
      tags: {
        runtime: "expo-api",
        ...(conversationId ? { "gen_ai.conversation.id": conversationId } : {}),
      },
      extra: {
        conversationId,
      },
    });
  },
};
