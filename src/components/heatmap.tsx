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
  columns?: number; // Width: how many columns.
  rows?: number; // Height: 7 = one week per column, Monday on top.
  cellSize?: number;
  gap?: number;
  radius?: number;
  plusColor?: string; // Default: --color-green.
  minusColor?: string; // Default: --color-red.
  emptyColor?: string; // Default: --color-surface.
  shades?: number[]; // Opacity per step, weakest first.
};

const DEFAULT_SHADES = [0.35, 0.65, 1]; // Weak, medium and strong shade.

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

// Splits the amount into steps (1 to steps), compared to the biggest day.
function levelOf(amount: number, maxAmount: number, steps: number) {
  if (amount === 0 || maxAmount === 0) return 0;
  const share = Math.abs(amount) / maxAmount;
  return Math.max(1, Math.ceil(share * steps));
}

function formatDay(date: Date) {
  return date.toLocaleDateString("nb-NO", { day: "numeric", month: "long" });
}

function formatAmount(amount: number) {
  const sign = amount > 0 ? "+" : amount < 0 ? "−" : "";
  return `${sign}${Math.abs(amount).toLocaleString("nb-NO")} kr`;
}

export function Heatmap({
  days,
  columns: columnCount = 26,
  rows = 7,
  cellSize = 14,
  gap = 4,
  radius = 4,
  plusColor,
  minusColor,
  emptyColor: emptyProp,
  shades = DEFAULT_SHADES,
}: HeatmapProps) {
  const [green, red, empty] = useCSSVariable([
    "--color-green",
    "--color-red",
    "--color-surface",
  ]);
  const greenColor = plusColor ?? paint(green, "#97d24a");
  const redColor = minusColor ?? paint(red, "#d24a4a");
  const emptyColor = emptyProp ?? paint(empty, "#eef1f4");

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
  // With 7 rows each column is a week (Monday on top). Otherwise the
  // last cell is today.
  const firstDay =
    rows === 7
      ? startOfWeek(today)
      : new Date(today.getFullYear(), today.getMonth(), today.getDate());
  firstDay.setDate(
    firstDay.getDate() - (columnCount * rows - (rows === 7 ? 7 : 1)),
  );

  const columns = Array.from({ length: columnCount }, (_, column) =>
    Array.from({ length: rows }, (_, row) => {
      const date = new Date(firstDay);
      date.setDate(firstDay.getDate() + column * rows + row);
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
    const level = levelOf(amount, maxAmount, shades.length);
    if (level === 0) return { backgroundColor: emptyColor };
    return {
      backgroundColor: amount > 0 ? greenColor : redColor,
      opacity: shades[level - 1],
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
          {columns.map((column, index) => (
            <View key={index} style={{ gap, marginRight: gap }}>
              {column.map((date) => (
                <View
                  key={dayKey(date)}
                  accessible={colorOf(date) !== null}
                  accessibilityLabel={labelOf(date)}
                  style={[
                    { width: cellSize, height: cellSize, borderRadius: radius },
                    colorOf(date),
                  ]}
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
});
