import { desc, eq } from "drizzle-orm";
import { db } from "./db/client";
import { groceryItems } from "./db/schema";

export const listItems = async () => {
  const items = await db
    .select()
    .from(groceryItems)
    .orderBy(desc(groceryItems.updated_at));

  return items;
};

export const createItem = async (input: {
  name: string;
  category: string;
  quantity: number;
  priority: string;
}) => {
  const item = await db
    .insert(groceryItems)
    .values({
      id: crypto.randomUUID(),
      name: input.name,
      category: input.category,
      quantity: Math.max(1, input.quantity),
      completed: false,
      priority: input.priority,
      updated_at: Date.now(),
    })
    .returning();

  return item[0];
};

export const setItemCompleted = async (
  id: string,
  completed: boolean,
) => {
  const item = await db
    .update(groceryItems)
    .set({ completed, updated_at: Date.now() })
    .where(eq(groceryItems.id, id))
    .returning();

  if (!item.length) return null;
  return item[0];
};

export const updateItemQuantity = async (
  id: string,
  quantity: number,
) => {
  const item = await db
    .update(groceryItems)
    .set({
      quantity: Math.max(1, Math.floor(quantity)),
      updated_at: Date.now(),
    })
    .where(eq(groceryItems.id, id))
    .returning();

  if (!item.length) return null;
  return item[0];
};

export const deleteGroceryItem = async (id: string) => {
  await db.delete(groceryItems).where(eq(groceryItems.id, id));
};

export const clearPurchasedItems = async () => {
  await db.delete(groceryItems).where(eq(groceryItems.completed, true));
};
