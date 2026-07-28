import { clearCompletedItems } from "@/lib/server/db-actions";
import { verifyUser } from "./index+api";

export async function POST(request: Request) {
  try {
    const userId = await verifyUser(request);

    await clearCompletedItems(userId);

    return Response.json({ ok: true }, { status: 200 });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Failed to clear completed items";

    if (
      message === "Missing or malformed access token" ||
      message.includes("Unauthorized")
    ) {
      return Response.json({ error: message }, { status: 401 });
    }
    return Response.json({ error: message }, { status: 500 });
  }
}
