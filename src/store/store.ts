import { ItemResponse, ItemsResponse, Store } from "@/types";
import { generateAPIUrl } from "@/utils";
import { create } from "zustand";

export const useStore = create<Store>((set, get) => ({
  items: [],

  isLoading: false,

  hasHydrated: false,

  isSubmitting: false,

  pendingIds: [],

  error: null,

  toast: null,

  showToast: (data) => set({ toast: data }),

  clearToast: () => set({ toast: null }),

  loadItems: async (token) => {
    set({
      isLoading: true,
      error: null,
    });

    try {
      const response = await fetch(generateAPIUrl("/api/items"), {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) throw new Error(`Request failed (${response.status})`);

      const payload = (await response.json()) as ItemsResponse;

      set({ items: payload.items });
    } catch (error) {
      console.error("Error loading items:", error);
      set({ error: "Something went wrong", toast: { message: "Failed to load items", type: "error" } });
    } finally {
      set({
        isLoading: false,
        hasHydrated: true,
      });
    }
  },

  addItem: async (input, token) => {
    set({ error: null, isSubmitting: true });

    try {
      const res = await fetch(generateAPIUrl("/api/items"), {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: input.name,
          category: input.category,
          quantity: input.quantity ? Math.max(1, input.quantity) : null,
          priority: input.priority,
          dueAt: input.dueAt ?? null,
        }),
      });
      const payload = (await res.json()) as ItemResponse;
      if (!res.ok) throw new Error(`Request failed (${res.status})`);

      set((state) => ({ items: [payload.item, ...state.items], toast: { message: "Item added", type: "success" } }));
      return payload.item;
    } catch (error) {
      console.error("Error adding item:", error);
      set({ error: "Something went wrong", toast: { message: "Failed to add item", type: "error" } });
    } finally {
      set({ isSubmitting: false });
    }
  },

  updateQuantity: async (id, quantity, token) => {
    const nextQuantity = Math.max(1, quantity);
    set({ error: null });
    set((state) => ({ pendingIds: [...state.pendingIds, id] }));

    try {
      const res = await fetch(generateAPIUrl(`/api/items/${id}`), {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ quantity: nextQuantity }),
      });
      const payload = (await res.json()) as ItemResponse;
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      set((state) => ({
        items: state.items.map((item) =>
          item.id === id ? payload.item : item,
        ),
      }));
    } catch (error) {
      console.error("Error updating quantity:", error);
      set({ error: "Something went wrong", toast: { message: "Failed to update quantity", type: "error" } });
    } finally {
      set((state) => ({ pendingIds: state.pendingIds.filter((i) => i !== id) }));
    }
  },

  toggleCompleted: async (id, token) => {
    const currentItem = get().items.find((item) => item.id === id);
    if (!currentItem) return;

    const nextCompleted = !currentItem.completed;
    set({ error: null });
    set((state) => ({ pendingIds: [...state.pendingIds, id] }));
    try {
      const res = await fetch(generateAPIUrl(`/api/items/${id}`), {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ completed: nextCompleted }),
      });

      const payload = (await res.json()) as ItemResponse;
      if (!res.ok) throw new Error(`Request failed (${res.status})`);

      set((state) => ({
        items: state.items.map((item) =>
          item.id === id ? payload.item : item,
        ),
      }));
    } catch (error) {
      console.error("Error toggling completed:", error);
      set({ error: "Something went wrong", toast: { message: "Failed to update item", type: "error" } });
    } finally {
      set((state) => ({ pendingIds: state.pendingIds.filter((i) => i !== id) }));
    }
  },

  removeItem: async (id, token) => {
    set({ error: null });
    set((state) => ({ pendingIds: [...state.pendingIds, id] }));
    try {
      const res = await fetch(generateAPIUrl(`/api/items/${id}`), {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);

      set((state) => ({ items: state.items.filter((item) => item.id !== id) }));
    } catch (error) {
      console.error("Error removing item:", error);
      set({ error: "Something went wrong", toast: { message: "Failed to remove item", type: "error" } });
    } finally {
      set((state) => ({ pendingIds: state.pendingIds.filter((i) => i !== id) }));
    }
  },

  clearCompleted: async (token) => {
    set({ error: null, isSubmitting: true });
    try {
      const res = await fetch(generateAPIUrl("/api/items/clear-completed"), {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);

      const items = get().items.filter((item) => !item.completed);
      set({ items, toast: { message: "Completed items cleared", type: "success" } });
    } catch (error) {
      console.error("Error clearing completed:", error);
      set({ error: "Something went wrong", toast: { message: "Failed to clear items", type: "error" } });
    } finally {
      set({ isSubmitting: false });
    }
  },
}));
