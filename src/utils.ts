// import * as Linking from "expo-linking";

// export const generateAPIUrl = (relativePath: string) => {
//   const path = relativePath.startsWith("/")
//     ? relativePath
//     : `/${relativePath}`;

//   if (__DEV__) {
//     return Linking.createURL(path);
//   }

//   if (!process.env.EXPO_PUBLIC_API_BASE_URL) {
//     throw new Error(
//       "EXPO_PUBLIC_API_BASE_URL environment variable is not defined"
//     );
//   }

//   return process.env.EXPO_PUBLIC_API_BASE_URL + path;
// };

export function generateAPIUrl(path: string) {
  const baseUrl = process.env.EXPO_PUBLIC_API_BASE_URL;

  if (!baseUrl) {
    throw new Error("EXPO_PUBLIC_API_BASE_URL is not defined");
  }

  return `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
