import { google } from "@ai-sdk/google";
import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  generateText,
  isStepCount,
  streamText,
  toUIMessageStream,
} from "ai";
import { verifyUser } from "../items/index+api";
import SYSTEM_PROMPT from "@/lib/server/chat/system";
import createTools from "@/lib/server/chat/tools";
import { initServerSentry, Sentry } from "@/lib/server/sentry";

initServerSentry();

const MODEL_ID = "gemini-2.5-flash";
const AGENT_NAME = "XPlan Planner";

const RESEARCH_HINT =
  /\b(trip|travel|travelling|traveling|going to|visit|visiting|weather|forecast|itinerary|trek|trekker|beach|outdoor|hike|hiking|monsoon|rain|temperature)\b/i;

function latestUserText(messages: unknown[]): string {
  for (let i = messages.length - 1; i >= 0; i--) {
    const msg = messages[i] as {
      role?: string;
      parts?: { type?: string; text?: string }[];
      content?: string;
    };
    if (msg?.role !== "user") continue;
    if (typeof msg.content === "string" && msg.content.trim()) {
      return msg.content.trim();
    }
    const text = msg.parts
      ?.filter((p) => p.type === "text" && p.text)
      .map((p) => p.text)
      .join(" ")
      .trim();
    if (text) return text;
  }
  return "";
}

/** Gemini cannot mix google_search with custom function tools in one call. */
async function researchLocalContext(userText: string): Promise<string | null> {
  if (!RESEARCH_HINT.test(userText)) return null;

  try {
    const { text } = await generateText({
      model: google(MODEL_ID),
      tools: {
        google_search: google.tools.googleSearch({}),
      },
      stopWhen: isStepCount(4),
      prompt: `The user is planning: "${userText}"

Use Google Search to find current weather / forecast and any practical local tips for their dates and place.

Reply with a SHORT briefing (max 120 words) for a packing checklist:
- Temperature range and rain/heat risk
- 3–6 concrete packing or prep suggestions (umbrella, sunscreen, mosquito repellent, etc.)
No markdown tables. No "I searched". Just the briefing.`,
    });

    return text?.trim() || null;
  } catch (error) {
    Sentry.captureException(error);
    console.error("Research pass failed:", error);
    return null;
  }
}

export async function POST(request: Request) {
  return Sentry.withIsolationScope(async () => {
    try {
      const userId = await verifyUser(request);
      Sentry.setUser({ id: userId });

      const body = await request.json();
      const { messages, id: conversationId } = body as {
        messages?: unknown;
        id?: string;
      };

      if (typeof conversationId === "string" && conversationId) {
        Sentry.setConversationId(conversationId);
      }

      if (!Array.isArray(messages)) {
        return Response.json(
          { error: "Missing messages in request body." },
          { status: 400 },
        );
      }

      const tools = createTools(userId);
      const userText = latestUserText(messages);

      return await Sentry.startSpan(
        {
          op: "gen_ai.invoke_agent",
          name: `invoke_agent ${AGENT_NAME}`,
          attributes: {
            "gen_ai.operation.name": "invoke_agent",
            "gen_ai.agent.name": AGENT_NAME,
            "gen_ai.request.model": MODEL_ID,
            "gen_ai.pipeline.name": "xplan-ai-planner",
          },
        },
        async () => {
          const research = await researchLocalContext(userText);

          const system = research
            ? `${SYSTEM_PROMPT}

## Live research briefing (use this — do not invent weather)
${research}

When building the checklist in Mode B, incorporate relevant tips from this briefing into createPlanItem calls (e.g. umbrella if rain is likely). Mention one useful tip in your wrap-up.`
            : SYSTEM_PROMPT;

          const result = streamText({
            model: google(MODEL_ID),
            messages: await convertToModelMessages(messages),
            system,
            stopWhen: isStepCount(20),
            tools,
            onError: ({ error }) => {
              Sentry.captureException(error);
            },
          });

          return createUIMessageStreamResponse({
            stream: toUIMessageStream({ stream: result.stream, tools }),
            headers: {
              "Content-Type": "application/octet-stream",
              "Content-Encoding": "none",
            },
          });
        },
      );
    } catch (error) {
      Sentry.captureException(error);

      const message =
        error instanceof Error ? error.message : "Chat request failed";

      if (
        message === "Missing or malformed access token" ||
        message.includes("Unauthorized")
      ) {
        return Response.json({ error: message }, { status: 401 });
      }

      return Response.json(
        { error: "Chat request failed. Please try again." },
        { status: 500 },
      );
    }
  });
}
