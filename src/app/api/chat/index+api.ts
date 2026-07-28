import { google } from "@ai-sdk/google";
import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  isStepCount,
  streamText,
  toUIMessageStream,
} from "ai";
import { verifyUser } from "../items/index+api";
import { SYSTEM_PROMPT } from "./system";
import { createTools } from "./tools";

export async function POST(request: Request) {
  try {
    const userId = await verifyUser(request);

    const { messages } = await request.json();

    const result = streamText({
      model: google("gemini-2.5-flash"),
      messages: await convertToModelMessages(messages),
      system: SYSTEM_PROMPT,
      stopWhen: isStepCount(5),
      toolChoice: "required",
      tools: createTools(userId),
    });

    console.log(JSON.stringify(result.response, null, 2));

    return createUIMessageStreamResponse({
      stream: result.toUIMessageStream({
        sendReasoning: false,
      }),
      headers: {
        "Content-Type": "application/octet-stream",
        "Content-Encoding": "none",
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Chat request failed";

    if (
      message === "Missing or malformed access token" ||
      message.includes("Unauthorized")
    ) {
      return Response.json({ error: message }, { status: 401 });
    }

    return Response.json({ error: message }, { status: 500 });
  }
}
