import { AI_PLANNER_CATEGORY } from "@/types";
import { createItem } from "@/lib/server/db-actions";
import { tool } from "ai";
import { z } from "zod";

/** Custom function tools only — never mix with google.tools.* in the same call. */
export default function createTools(userId: string) {
  return {
    createPlanItem: tool({
      description:
        "Add one checklist item to the user's AI Planner list. Call once per item — 5 to 10 calls is normal for a full plan.",
      inputSchema: z.object({
        name: z
          .string()
          .describe(
            "Human-friendly reminder, e.g. 'Pack your toothbrush', \"Don't forget the power bank\", 'Book movie tickets'",
          ),
        priority: z
          .enum(["low", "medium", "high"])
          .describe(
            "high = easy to forget or time-critical, medium = normal prep, low = nice-to-have",
          ),
        quantity: z
          .number()
          .int()
          .positive()
          .optional()
          .describe(
            "Only for countable things (2 tickets, 3 snacks). Omit for action reminders.",
          ),
      }),
      execute: async ({ name, priority, quantity }) => {
        const item = await createItem({
          name,
          category: AI_PLANNER_CATEGORY,
          priority,
          quantity: quantity ?? null,
          userId,
        });

        return { id: item.id, name: item.name, category: item.category };
      },
    }),
  };
}
