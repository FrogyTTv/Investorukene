import StyledScrollView from "@/components/styledScrollview";
import { TextDisplay, TextH4, TextP } from "@/components/textSystem";
import { MessageCard, TransactionCard } from "@/components/transactionCard";
import {
  getTransactionsForDay,
  parseDateKey,
  toDateKey,
  type Transaction,
} from "@/db/database";
import { useFocusQuery } from "@/hooks/useFocusQuery";
import { amountColor, capitalizeFirst, formatKroner } from "@/utils/format";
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
          <View className="gap-1 pb-[6px]">
            <TextP className="text-text-muted">
              {capitalizeFirst(fullDate)}
            </TextP>
            <TextDisplay className={hasResult ? amountColor(total) : ""}>
              {hasResult ? formatKroner(total) : "–"}
            </TextDisplay>
            {hasResult && (
              <TextP className="text-text-muted">
                {transactions.length === 1
                  ? "1 transaksjon"
                  : `${transactions.length} transaksjoner`}
              </TextP>
            )}
          </View>

          <View className="gap-[8px]">
            <TextH4>Transaksjoner</TextH4>
            {error ? (
              <MessageCard text="Kunne ikke laste transaksjoner" isError />
            ) : loading ? (
              <MessageCard text="Laster …" />
            ) : transactions.length === 0 ? (
              <MessageCard text="Ingen transaksjoner" />
            ) : (
              <TransactionCard items={transactions} />
            )}
          </View>
        </View>
      </StyledScrollView>
    </View>
  );
}
