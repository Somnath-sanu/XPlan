import { createItem, listItems } from "@/lib/server/db-actions";
import { verifyToken } from "@clerk/backend";

export async function GET(request: Request) {
  try {
    const userId = await verifyUser(request);

    const items = await listItems(userId);

    return Response.json({ items }, { status: 200 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch items";

    if (
      message === "Missing or malformed access token" ||
      message.includes("Unauthorized")
    ) {
      return Response.json({ error: message }, { status: 401 });
    }

    return Response.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const userId = await verifyUser(request);

    const body = await request.json();

    const { name, quantity, priority, category, dueAt } = body;

    if (!name || !category || !priority) {
      return Response.json(
        { error: "Please provide all required fields." },
        { status: 400 },
      );
    }

    const item = await createItem({
      name,
      category,
      quantity,
      priority,
      dueAt: dueAt ?? null,
      userId,
    });

    return Response.json({ item }, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to create item";

    if (
      message === "Missing or malformed access token" ||
      message.includes("Unauthorized")
    ) {
      return Response.json({ error: message }, { status: 401 });
    }

    return Response.json({ error: message }, { status: 500 });
  }
}

export const verifyUser = async (request: Request) => {
  const authHeader = request.headers.get("authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new Error("Missing or malformed access token");
  }

  const token = authHeader.split(" ")[1];

  const decodedToken = await verifyToken(token, {
    secretKey: process.env.CLERK_SECRET_KEY,
  });

  if (!decodedToken || !decodedToken.sub) {
    throw new Error("Unauthorized");
  }

  return decodedToken.sub;
};
