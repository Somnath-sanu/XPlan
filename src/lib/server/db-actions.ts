import { Item, Priority } from "@/types";
import { and, desc, eq } from "drizzle-orm";
import { db } from "./db/client";
import { items } from "./db/schema";

type DbItem = typeof items.$inferSelect;

export const toClientItem = (row: DbItem): Item => ({
  id: row.id,
  name: row.name,
  category: row.category,
  quantity: row.quantity,
  completed: row.completed,
  priority: row.priority as Priority,
  dueAt: row.dueAt ? row.dueAt.toISOString() : null,
  createdAt: row.created_at.toISOString(),
});

// TODO: Don't send userId back to user
export const listItems = async (userId: string) => {
  const data = await db
    .select()
    .from(items)
    .where(eq(items.userId, userId))
    .orderBy(desc(items.updated_at));

  return data.map(toClientItem);
};

export const createItem = async (input: {
  name: string;
  category: string;
  quantity?: number | null;
  priority: string;
  dueAt?: string | null;
  userId: string;
}) => {
  const item = await db
    .insert(items)
    .values({
      id: crypto.randomUUID(),
      name: input.name,
      category: input.category,
      quantity: input.quantity != null ? Math.max(1, input.quantity) : null,
      completed: false,
      priority: input.priority,
      dueAt: input.dueAt ? new Date(input.dueAt) : null,
      userId: input.userId,
    })
    .returning();

  return toClientItem(item[0]);
};

export const setItemCompleted = async (
  id: string,
  completed: boolean,
  userId: string,
) => {
  const item = await db
    .update(items)
    .set({ completed })
    .where(and(eq(items.id, id), eq(items.userId, userId)))
    .returning();

  if (!item.length) return null;
  return toClientItem(item[0]);
};

export const updateItemQuantity = async (
  id: string,
  quantity: number,
  userId: string,
) => {
  const item = await db
    .update(items)
    .set({
      quantity: Math.max(1, Math.floor(quantity)),
    })
    .where(and(eq(items.id, id), eq(items.userId, userId)))
    .returning();

  if (!item.length) return null;
  return toClientItem(item[0]);
};

export const deleteItem = async (id: string, userId: string) => {
  await db.delete(items).where(and(eq(items.id, id), eq(items.userId, userId)));
};

// This will delete all the completed items/tasks
export const clearCompletedItems = async (userId: string) => {
  await db
    .delete(items)
    .where(and(eq(items.completed, true), eq(items.userId, userId)));
};
