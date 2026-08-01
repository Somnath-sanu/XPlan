export type Priority = "low" | "medium" | "high";

/** Category used for all items created by the AI Plan chat */
export const AI_PLANNER_CATEGORY = "AI Planner";

// do not need to store or manage the userId inside your client-side Zustand store.
export type Item = {
  id: string;
  name: string;
  category: string;
  quantity: number | null;
  completed: boolean;
  priority: Priority;
  dueAt: string | null;
  createdAt: string;
};

export type CreateItemInput = {
  name: string;
  category: string;
  quantity: number | null;
  priority: Priority;
  dueAt?: string | null;
};

export type ItemsResponse = { items: Item[] };
export type ItemResponse = { item: Item };

export type ToastData = {
  message: string;
  type: "success" | "error";
};

export type Store = {
  items: Item[];
  isLoading: boolean;
  /** True after the first loadItems attempt finishes (success or error). */
  hasHydrated: boolean;
  isSubmitting: boolean;
  pendingIds: string[];
  error: string | null;
  toast: ToastData | null;
  loadItems: (token: string | null) => Promise<void>;
  addItem: (
    input: CreateItemInput,
    token: string | null,
  ) => Promise<Item | void>;
  updateQuantity: (
    id: string,
    quantity: number,
    token: string | null,
  ) => Promise<void>;
  toggleCompleted: (id: string, token: string | null) => Promise<void>;
  removeItem: (id: string, token: string | null) => Promise<void>;
  clearCompleted: (token: string | null) => Promise<void>;
  showToast: (data: ToastData) => void;
  clearToast: () => void;
};

// But what if user want some other category? so using string category type as of now

export type Category =
  // --- Personal & Lifestyle ---
  | "Daily" // Everyday repetitive habits or chores
  | "Study" // Reading, courses, homework, research
  | "Gym" // Workouts, exercise tracking, fitness goals
  | "Work" // Career tasks, meetings, projects

  // --- Travel & Vacation ---
  | "Packing" // Clothing, toiletries, personal care items to pack
  | "Transport" // Flights, trains, car rentals, gas stops, driving directions
  | "Lodging" // Hotels, Airbnb bookings, check-in tasks, stays
  | "Itinerary" // Sightseeing, museum visits, tours, specific timed excursions
  | "Documents" // Passports, visas, insurance copies, boarding passes, tickets

  // --- Shopping & Miscellaneous ---
  | "Groceries" // Catch-all general supermarket items
  | "Shopping" // Clothes, electronics, gadgets, home goods
  | "Health" // Pharmacy, medicine, vitamins, skincare
  | "Other"; // Miscellaneous uncategorized items
