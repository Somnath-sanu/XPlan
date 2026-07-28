import { google } from "@ai-sdk/google";
import { tool } from "ai";
import { z } from "zod";
import { createItem } from "@/lib/server/db-actions";

export function createTools(userId: string) {
  return {
    createPlanItem: tool({
      description:
        "Create a single plan item in the user's todo list. Call multiple times to build a full plan.",
      inputSchema: z.object({
        name: z
          .string()
          .describe(
            "Actionable item name, e.g. 'Book movie tickets', 'Leave home by 6:30'",
          ),
        category: z
          .string()
          .describe(
            "Category for grouping: Movie, Travel, Gym, Study, Work, Groceries, Shopping, Health, Daily, Documents, Packing, or another fitting label",
          ),
        priority: z
          .enum(["low", "medium", "high"])
          .describe(
            "high = time-sensitive/critical, medium = normal step, low = optional",
          ),
        quantity: z
          .number()
          .int()
          .positive()
          .optional()
          .describe(
            "Use for countable items (tickets, groceries). Omit for action steps.",
          ),
      }),
      execute: async ({ name, category, priority, quantity }) => {
        console.log("TOOL EXECUTED:", {
          name,
          category,
          priority,
          quantity,
        });
        const item = await createItem({
          name,
          category,
          priority,
          quantity: quantity ?? null,
          userId,
        });
        return { id: item.id, name: item.name, category: item.category };
      },
    }),
    google_search: google.tools.googleSearch({}),
  };
}
