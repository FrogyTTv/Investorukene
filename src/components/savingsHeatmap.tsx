import { toDateKey } from "@/db/database";
import { useMonthlySavings } from "@/hooks/useMonthlySavings";
import { formatKroner } from "@/utils/format";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import { useState } from "react";
import {
  TouchableOpacity,
  View,
  type LayoutChangeEvent,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from "react-native";
import { FlatList } from "react-native-gesture-handler";
import { useCSSVariable } from "uniwind";
import { TextP, TextPS } from "./textSystem";

const WEEKDAYS = ["M", "T", "O", "T", "F", "L", "S"];
const MONTHS_BACK = 36;
// Every month renders 6 week rows so the panel keeps the same height while swiping.
const WEEK_ROWS = 6;

type Month = { year: number; month: number };

const buildMonths = (): Month[] => {
  const today = new Date();
  return Array.from({ length: MONTHS_BACK + 1 }, (_, i) => {
    const date = new Date(
      today.getFullYear(),
      today.getMonth() - MONTHS_BACK + i,
      1,
    );
    return { year: date.getFullYear(), month: date.getMonth() };
  });
};

const mixHex = (from: string, to: string, t: number) => {
  const parse = (hex: string) =>
    [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const a = parse(from);
  const b = parse(to);
  const mixed = a.map((c, i) => Math.round(c + (b[i] - c) * t));
  return `#${mixed.map((c) => c.toString(16).padStart(2, "0")).join("")}`;
};

const MonthPage = ({ year, month, width }: Month & { width: number }) => {
  const { daily } = useMonthlySavings(year, month);
  const [empty, green, red] = useCSSVariable([
    "--color-background",
    "--color-green",
    "--color-red",
  ]).map(String);

  const today = new Date();
  const isCurrentMonth =
    today.getFullYear() === year && today.getMonth() === month;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  // Monday-first offset of the 1st of the month.
  const leadingBlanks = (new Date(year, month, 1).getDay() + 6) % 7;

  const cells: (number | null)[] = [
    ...Array<null>(leadingBlanks).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length < WEEK_ROWS * 7) cells.push(null);
  const weeks = Array.from({ length: WEEK_ROWS }, (_, i) =>
    cells.slice(i * 7, i * 7 + 7),
  );

  const maxAbs = Math.max(1, ...[...daily.values()].map(Math.abs));
  const colorFor = (value: number) => {
    if (value === 0) return empty;
    // Floor the intensity so small amounts are still visibly red/green.
    const t = 0.3 + 0.7 * Math.min(1, Math.abs(value) / maxAbs);
    return mixHex(empty, value > 0 ? green : red, t);
  };

  return (
    <View style={{ width }} className="px-[24px]">
      <View className="gap-[6px]">
        <View className="flex-row gap-[6px]">
          {WEEKDAYS.map((label, i) => (
            <TextPS key={i} className="flex-1 text-center text-text-muted">
              {label}
            </TextPS>
          ))}
        </View>
        {weeks.map((week, w) => (
          <View key={w} className="flex-row gap-[6px]">
            {week.map((day, d) => {
              if (day === null) {
                return <View key={d} className="flex-1 aspect-square" />;
              }
              const isFuture = isCurrentMonth && day > today.getDate();
              const isToday = isCurrentMonth && day === today.getDate();
              const date = toDateKey(new Date(year, month, day));
              return (
                <TouchableOpacity
                  key={d}
                  activeOpacity={0.5}
                  disabled={isFuture}
                  accessibilityRole="button"
                  accessibilityLabel={date}
                  onPress={() =>
                    router.push({
                      pathname: "/screens/day",
                      params: { date },
                    })
                  }
                  className={`flex-1 aspect-square rounded-[10px] ${isFuture ? "opacity-40" : ""}`}
                  style={{ backgroundColor: colorFor(daily.get(day) ?? 0) }}
                >
                  {isToday && (
                    <View className="absolute inset-[4px] rounded-[6px] border-2 border-border-strong" />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
};

const MonthSummary = ({ year, month }: Month) => {
  const { total } = useMonthlySavings(year, month);
  const monthName = new Date(year, month, 1).toLocaleDateString("nb-NO", {
    month: "long",
    year: year === new Date().getFullYear() ? undefined : "numeric",
  });

  return (
    <View className="flex-row justify-between px-[24px] pt-[12px]">
      <TextP className="text-text-muted capitalize">{monthName}</TextP>
      <TextP className={total < 0 ? "text-red" : "text-text"}>
        {formatKroner(total)}
      </TextP>
    </View>
  );
};

export const SavingsHeatmap = () => {
  const [months] = useState(buildMonths);
  const [width, setWidth] = useState(0);
  const [pageIndex, setPageIndex] = useState(months.length - 1);

  const onLayout = (e: LayoutChangeEvent) => {
    setWidth(e.nativeEvent.layout.width);
  };

  // Switches the summary as soon as a swipe passes the halfway point.
  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const next = Math.round(e.nativeEvent.contentOffset.x / width);
    if (next !== pageIndex && next >= 0 && next < months.length) {
      setPageIndex(next);
      Haptics.selectionAsync();
    }
  };

  return (
    <View onLayout={onLayout}>
      {width > 0 && (
        <FlatList
          data={months}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          initialScrollIndex={months.length - 1}
          getItemLayout={(_, index) => ({
            length: width,
            offset: width * index,
            index,
          })}
          keyExtractor={({ year, month }) => `${year}-${month}`}
          renderItem={({ item }) => <MonthPage {...item} width={width} />}
          onScroll={onScroll}
          scrollEventThrottle={16}
          windowSize={3}
          initialNumToRender={1}
        />
      )}
      <MonthSummary {...months[pageIndex]} />
    </View>
  );
};
