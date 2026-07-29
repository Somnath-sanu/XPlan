import Constants from "expo-constants";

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
