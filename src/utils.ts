import Constants from "expo-constants";

/** Display dueAt when set, otherwise createdAt. */
export function formatItemDateTime(dueAt: string | null, createdAt: string) {
  const value = dueAt ?? createdAt;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function generateAPIUrl(relativePath: string) {
  const path = relativePath.startsWith("/")
    ? relativePath
    : `/${relativePath}`;

  if (process.env.NODE_ENV === "development") {
    const experienceUrl = Constants.experienceUrl;
    if (experienceUrl) {
      const origin = experienceUrl.replace("exp://", "http://");
      return origin.concat(path);
    }
  }

  const baseUrl = process.env.EXPO_PUBLIC_API_BASE_URL;

  if (!baseUrl) {
    throw new Error("EXPO_PUBLIC_API_BASE_URL is not defined");
  }

  return `${baseUrl}${path}`;
}
