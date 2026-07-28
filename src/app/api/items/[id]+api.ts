import {
  deleteItem,
  setItemCompleted,
  updateItemQuantity,
} from "@/lib/server/db-actions";
import { verifyUser } from "./index+api";

export async function PATCH(request: Request, { id }: { id: string }) {
  try {
    const userId = await verifyUser(request);

    const body = await request.json();

    const item = body.quantity
      ? await updateItemQuantity(id, body.quantity, userId)
      : await setItemCompleted(id, body.completed ?? true, userId);

    if (!item)
      return Response.json({ error: "Item not found." }, { status: 404 });

    return Response.json({ item });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to update item";

    if (
      message === "Missing or malformed access token" ||
      message.includes("Unauthorized")
    ) {
      return Response.json({ error: message }, { status: 401 });
    }
    return Response.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(request: Request, { id }: { id: string }) {
  try {
    const userId = await verifyUser(request);

    await deleteItem(id, userId);

    return Response.json({ ok: true }, { status: 200 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to delete item";

    if (
      message === "Missing or malformed access token" ||
      message.includes("Unauthorized")
    ) {
      return Response.json({ error: message }, { status: 401 });
    }

    return Response.json({ error: message }, { status: 500 });
  }
}
