import StyledScrollView from "@/components/styledScrollview";
import { TextH2, TextH4, TextP } from "@/components/textSystem";
import { getTransactionsForDay, type Transaction } from "@/db/database";
import { useReload } from "@/hooks/useReload";
import { formatKroner } from "@/utils/format";
import { Stack, useFocusEffect, useLocalSearchParams } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { useCallback, useEffect, useState } from "react";
import { View } from "react-native";

export default function Day() {
  const { date } = useLocalSearchParams<{ date: string }>();
  const db = useSQLiteContext();
  const { isReloading } = useReload();
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const load = useCallback(() => {
    getTransactionsForDay(db, date).then(setTransactions);
  }, [db, date]);

  useFocusEffect(load);

  useEffect(() => {
    if (isReloading) load();
  }, [isReloading, load]);

  const [year, month, day] = date.split("-").map(Number);
  const parsed = new Date(year, month - 1, day);
  const title = parsed.toLocaleDateString("nb-NO", {
    day: "numeric",
    month: "long",
  });
  const fullDate = parsed.toLocaleDateString("nb-NO", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const total = transactions.reduce((sum, t) => sum + t.amount, 0);

  return (
    <View className="flex-1 bg-background">
      <Stack.Screen options={{ title }} />
      <StyledScrollView>
        <View className="gap-[18px] pt-[10px]">
          <View className="bg-surface items-center justify-center gap-2 py-8 px-6 rounded-[27px]">
            <TextP className="text-text-muted">Spart denne dagen</TextP>
            <TextH2 className={total < 0 ? "text-red" : "text-text"}>
              {formatKroner(total)}
            </TextH2>
            <TextP className="text-text-muted capitalize">{fullDate}</TextP>
          </View>

          <View className="gap-[8px]">
            <TextH4>Transaksjoner</TextH4>
            {transactions.length === 0 ? (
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
