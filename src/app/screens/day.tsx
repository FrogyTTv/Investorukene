import StyledScrollView from "@/components/styledScrollview";
import { TextH2, TextH4, TextP } from "@/components/textSystem";
import {
  getTransactionsForDay,
  parseDateKey,
  toDateKey,
  type Transaction,
} from "@/db/database";
import { useFocusQuery } from "@/hooks/useFocusQuery";
import { formatKroner } from "@/utils/format";
import { Stack, useLocalSearchParams } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { useCallback } from "react";
import { View } from "react-native";

const NO_TRANSACTIONS: Transaction[] = [];

export default function Day() {
  const { date } = useLocalSearchParams<{ date?: string | string[] }>();
  const parsed = parseDateKey(date);

  // Reached without a valid date, e.g. through a deep link.
  if (parsed === null) {
    return (
      <View className="flex-1 bg-background items-center justify-center px-6">
        <TextP className="text-text-muted">Fant ikke denne dagen</TextP>
      </View>
    );
  }
  return <DayContent date={parsed} />;
}

function DayContent({ date }: { date: Date }) {
  const db = useSQLiteContext();
  const dateKey = toDateKey(date);
  const query = useCallback(
    () => getTransactionsForDay(db, dateKey),
    [db, dateKey],
  );
  const {
    data: transactions,
    error,
    loading,
  } = useFocusQuery<Transaction[]>(query, NO_TRANSACTIONS);

  const title = date.toLocaleDateString("nb-NO", {
    day: "numeric",
    month: "long",
  });
  const fullDate = date.toLocaleDateString("nb-NO", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  // Without a result there is no total to show, so 0 kr would be misleading.
  const hasResult = !loading && !error;
  const total = transactions.reduce((sum, t) => sum + t.amount, 0);

  return (
    <View className="flex-1 bg-background">
      <Stack.Screen options={{ title }} />
      <StyledScrollView>
        <View className="gap-[18px] pt-[10px]">
          <View className="bg-surface items-center justify-center gap-2 py-8 px-6 rounded-[27px]">
            <TextP className="text-text-muted">Spart denne dagen</TextP>
            <TextH2 className={total < 0 ? "text-red" : "text-text"}>
              {hasResult ? formatKroner(total) : "–"}
            </TextH2>
            <TextP className="text-text-muted capitalize">{fullDate}</TextP>
          </View>

          <View className="gap-[8px]">
            <TextH4>Transaksjoner</TextH4>
            {error ? (
              <View className="bg-surface flex-row items-center h-[61px] px-6 rounded-[17px]">
                <TextP className="text-red">
                  Kunne ikke laste transaksjoner
                </TextP>
              </View>
            ) : loading ? (
              <View className="bg-surface flex-row items-center h-[61px] px-6 rounded-[17px]">
                <TextP className="text-text-muted">Laster …</TextP>
              </View>
            ) : transactions.length === 0 ? (
              <View className="bg-surface flex-row items-center h-[61px] px-6 rounded-[17px]">
                <TextP className="text-text-muted">Ingen transaksjoner</TextP>
              </View>
            ) : (
              transactions.map(({ id, amount, note }) => (
                <View
                  key={id}
                  className="bg-surface flex-row items-center justify-between h-[61px] px-6 rounded-[17px]"
                >
                  <TextP>{note ?? (amount < 0 ? "Uttak" : "Innskudd")}</TextP>
                  <TextP className={amount < 0 ? "text-red" : "text-text"}>
                    {formatKroner(amount)}
                  </TextP>
                </View>
              ))
            )}
          </View>
        </View>
      </StyledScrollView>
    </View>
  );
}
