import {
  getRecentTransactions,
  parseDateKey,
  toDateKey,
  type Transaction,
} from "@/db/database";
import { useFocusQuery } from "@/hooks/useFocusQuery";
import { capitalizeFirst, formatKroner } from "@/utils/format";
import { router } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { useCallback } from "react";
import { View } from "react-native";
import { MessageCard, TransactionCard } from "./transactionCard";
import { TextH4, TextP } from "./textSystem";

const NO_TRANSACTIONS: Transaction[] = [];

const dayLabel = (dateKey: string) => {
  const date = parseDateKey(dateKey);
  if (!date) return dateKey;
  const today = new Date();
  const yesterday = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate() - 1,
  );
  if (dateKey === toDateKey(today)) return "I dag";
  if (dateKey === toDateKey(yesterday)) return "I går";
  return date.toLocaleDateString("nb-NO", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: date.getFullYear() === today.getFullYear() ? undefined : "numeric",
  });
};

const groupByDay = (transactions: Transaction[]) => {
  const groups: { date: string; items: Transaction[] }[] = [];
  for (const transaction of transactions) {
    const last = groups[groups.length - 1];
    if (last?.date === transaction.date) last.items.push(transaction);
    else groups.push({ date: transaction.date, items: [transaction] });
  }
  return groups;
};

const openDay = ({ date }: Transaction) =>
  router.push({ pathname: "/screens/day", params: { date } });

export const TransactionLog = () => {
  const db = useSQLiteContext();
  const query = useCallback(() => getRecentTransactions(db), [db]);
  const { data, error, loading } = useFocusQuery<Transaction[]>(
    query,
    NO_TRANSACTIONS,
  );

  return (
    <View className="gap-[8px]">
      <TextH4>Logg</TextH4>
      {error ? (
        <MessageCard text="Kunne ikke laste loggen" isError />
      ) : loading ? (
        <MessageCard text="Laster …" />
      ) : data.length === 0 ? (
        <MessageCard text="Ingen transaksjoner ennå" />
      ) : (
        <View className="gap-[18px]">
          {groupByDay(data).map(({ date, items }) => {
            const total = items.reduce((sum, t) => sum + t.amount, 0);
            return (
              <View key={date} className="gap-[8px]">
                <View className="flex-row justify-between px-1">
                  <TextP className="text-text-muted">
                    {capitalizeFirst(dayLabel(date))}
                  </TextP>
                  <TextP className="text-text-muted">
                    {formatKroner(total)}
                  </TextP>
                </View>
                <TransactionCard items={items} onPress={openDay} />
              </View>
            );
          })}
        </View>
      )}
    </View>
  );
};
