import { getDailySavings, type DaySavings } from "@/db/database";
import { useFocusQuery } from "@/hooks/useFocusQuery";
import { useSQLiteContext } from "expo-sqlite";
import { useCallback, useMemo } from "react";

const EMPTY: Map<number, DaySavings> = new Map();

export const useMonthlySavings = (year: number, month: number) => {
  const db = useSQLiteContext();
  const query = useCallback(
    () => getDailySavings(db, year, month),
    [db, year, month],
  );
  const { data: daily, error, loading, reload } = useFocusQuery(query, EMPTY);

  const total = useMemo(() => {
    let sum = 0;
    for (const { total } of daily.values()) sum += total;
    return sum;
  }, [daily]);

  return { daily, total, error, loading, reload };
};
