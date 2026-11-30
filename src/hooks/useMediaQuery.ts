
import { useCallback, useMemo, useSyncExternalStore } from "react";

export default function useMediaQuery(query: string): boolean {
  const mediaQuery = useMemo(
    () =>
      typeof window === "undefined" ? null : window.matchMedia(query),
    [query]
  );
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      if (!mediaQuery) return () => {};

      mediaQuery.addEventListener("change", onStoreChange);
      return () => mediaQuery.removeEventListener("change", onStoreChange);
    },
    [mediaQuery]
  );
  const getSnapshot = useCallback(
    () => mediaQuery?.matches ?? false,
    [mediaQuery]
  );

  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
