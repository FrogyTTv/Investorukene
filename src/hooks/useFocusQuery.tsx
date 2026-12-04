import { useReload } from "@/hooks/useReload";
import { useFocusEffect } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Runs `query` when the screen gains focus and on pull-to-refresh.
 * Only the latest request may update state, so a slow earlier response
 * never overwrites newer data. `query` must be memoized by the caller.
 */
export const useFocusQuery = <T,>(query: () => Promise<T>, initial: T) => {
  const { isReloading } = useReload();
  const [data, setData] = useState(initial);
  const [error, setError] = useState<Error | null>(null);
  const latestRequest = useRef(0);

  const load = useCallback(() => {
    const request = ++latestRequest.current;
    query()
      .then((result) => {
        if (request !== latestRequest.current) return;
        setData(result);
        setError(null);
      })
      .catch((e: unknown) => {
        if (request !== latestRequest.current) return;
        console.warn("Database query failed", e);
        setError(e instanceof Error ? e : new Error(String(e)));
      });
    // Invalidate the in-flight request on blur, unmount or a new query.
    return () => {
      latestRequest.current++;
    };
  }, [query]);

  useFocusEffect(load);

  useEffect(() => {
    if (isReloading) load();
  }, [isReloading, load]);

  return { data, error };
};
