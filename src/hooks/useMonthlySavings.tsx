import { getDailySavings } from "@/db/database";
import { useReload } from "@/hooks/useReload";
import { useFocusEffect } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { useCallback, useEffect, useState } from "react";

export const useMonthlySavings = (year: number, month: number) => {
  const db = useSQLiteContext();
  const { isReloading } = useReload();
  const [daily, setDaily] = useState<Map<number, number>>(() => new Map());

  const load = useCallback(() => {
    getDailySavings(db, year, month).then(setDaily);
  }, [db, year, month]);

  useFocusEffect(load);

  useEffect(() => {
    if (isReloading) load();
  }, [isReloading, load]);

  let total = 0;
  for (const value of daily.values()) total += value;

  return { daily, total };
};
