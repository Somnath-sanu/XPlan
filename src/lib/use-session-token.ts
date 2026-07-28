import { useAuth } from "@clerk/expo";
import { useEffect, useState } from "react";

export function useSessionToken() {
  const { getToken, isSignedIn, isLoaded } = useAuth();
  const [token, setToken] = useState<string | null>(null);
  const [isValidating, setIsValidating] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function fetchToken() {
      if (!isLoaded) return;

      if (!isSignedIn) {
        if (isMounted) {
          setToken(null);
          setIsValidating(false);
        }
        return;
      }

      try {
        // Clerk caches this internally on device; resolves instantly
        const jwt = await getToken();
        if (isMounted) {
          setToken(jwt);
        }
      } catch (error) {
        console.error("Failed to retrieve system auth token:", error);
        if (isMounted) setToken(null);
      } finally {
        if (isMounted) setIsValidating(false);
      }
    }

    fetchToken();

    return () => {
      isMounted = false;
    };
  }, [isSignedIn, isLoaded, getToken]);

  return {
    token,
    isReady: isLoaded && !isValidating,
  };
}
