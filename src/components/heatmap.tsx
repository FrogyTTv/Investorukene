import { paint } from "@/utils/paint";
import { type ComponentRef, useMemo, useRef } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { useCSSVariable } from "uniwind";

export type HeatmapDay = {
  date: Date;
  amount: number; // Plus or minus for the day, in kroner.
};

type HeatmapProps = {
  days: HeatmapDay[];
  weeks?: number;
};

const CELL_SIZE = 14;
const CELL_GAP = 4;

const LEVEL_OPACITY = [0.35, 0.65, 1]; // Weak, medium and strong shade.

function dayKey(date: Date) {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

// Monday of the week that holds the given date.
function startOfWeek(date: Date) {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const weekday = (start.getDay() + 6) % 7; // Monday = 0, Sunday = 6
  start.setDate(start.getDate() - weekday);
  return start;
}

// Splits the amount into 3 shades, compared to the biggest day.
function levelOf(amount: number, maxAmount: number) {
  if (amount === 0 || maxAmount === 0) return 0;
  const share = Math.abs(amount) / maxAmount;
  if (share > 2 / 3) return 3;
  if (share > 1 / 3) return 2;
  return 1;
}

function formatDay(date: Date) {
  return date.toLocaleDateString("nb-NO", { day: "numeric", month: "long" });
}

function formatAmount(amount: number) {
  const sign = amount > 0 ? "+" : amount < 0 ? "−" : "";
  return `${sign}${Math.abs(amount).toLocaleString("nb-NO")} kr`;
}

export function Heatmap({ days, weeks = 26 }: HeatmapProps) {
  const [green, red, empty] = useCSSVariable([
    "--color-green",
    "--color-red",
    "--color-heatmap-empty",
  ]);
  const greenColor = paint(green, "#97d24a");
  const redColor = paint(red, "#d24a4a");
  const emptyColor = paint(empty, "#eef1f4");

  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);

  // Adds up all entries on the same day.
  const amounts = useMemo(() => {
    const totals = new Map<string, number>();
    for (const day of days) {
      const key = dayKey(day.date);
      totals.set(key, (totals.get(key) ?? 0) + day.amount);
    }
    return totals;
  }, [days]);
  const amountOf = (date: Date) => amounts.get(dayKey(date)) ?? 0;
  const labelOf = (date: Date) =>
    `${formatDay(date)}: ${formatAmount(amountOf(date))}`;

  const today = new Date();
  const firstDay = startOfWeek(today);
  firstDay.setDate(firstDay.getDate() - (weeks - 1) * 7);

  // One column per week, Monday at the top.
  const columns = Array.from({ length: weeks }, (_, week) =>
    Array.from({ length: 7 }, (_, weekday) => {
      const date = new Date(firstDay);
      date.setDate(firstDay.getDate() + week * 7 + weekday);
      return date;
    }),
  );

  // Biggest day in the visible weeks, so old days don't change the shades.
  let maxAmount = 0;
  for (const column of columns) {
    for (const date of column) {
      if (date <= today) {
        maxAmount = Math.max(maxAmount, Math.abs(amountOf(date)));
      }
    }
  }

  const colorOf = (date: Date) => {
    if (date > today) return null;
    const amount = amountOf(date);
    const level = levelOf(amount, maxAmount);
    if (level === 0) return { backgroundColor: emptyColor };
    return {
      backgroundColor: amount > 0 ? greenColor : redColor,
      opacity: LEVEL_OPACITY[level - 1],
    };
  };

  return (
    <View className="bg-background py-6 px-5 rounded-[27px]">
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        ref={scrollRef}
        onContentSizeChange={() =>
          scrollRef.current?.scrollToEnd({ animated: false })
        } // Start on the newest week.
      >
        <View style={styles.row}>
          {columns.map((column, week) => (
            <View key={week} style={styles.column}>
              {column.map((date) => (
                <View
                  key={dayKey(date)}
                  accessible={colorOf(date) !== null}
                  accessibilityLabel={labelOf(date)}
                  style={[styles.cell, colorOf(date)]}
                />
              ))}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
  },
  column: {
    gap: CELL_GAP,
    marginRight: CELL_GAP,
  },
  cell: {
    width: CELL_SIZE,
    height: CELL_SIZE,
    borderRadius: 4,
  },
});
