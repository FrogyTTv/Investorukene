import { parseDateKey, toDateKey } from "@/db/database";
import { useMonthlySavings } from "@/hooks/useMonthlySavings";
import { capitalizeFirst, formatKroner } from "@/utils/format";
import * as Haptics from "expo-haptics";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  AppState,
  TouchableOpacity,
  View,
  type LayoutChangeEvent,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from "react-native";
import { FlatList } from "react-native-gesture-handler";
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

const monthKey = ({ year, month }: Month) => `${year}-${month}`;

const SAVED_FILL = "#80fa7c";
const SPENT_FILL = "#fa7c7e";
const EVEN_FILL = "rgba(255, 255, 255, 0.24)";
const EMPTY_FILL = "rgba(255, 255, 255, 0.1)";
const TODAY_RING = "#ffffff";

const fillFor = (value: number, count: number) => {
  if (value > 0) return SAVED_FILL;
  if (value < 0) return SPENT_FILL;
  // Transactions that cancel out are still activity, unlike an empty day.
  return count > 0 ? EVEN_FILL : EMPTY_FILL;
};

// Ignores the second tap of a double tap, which would push the day screen twice.
const PRESS_GUARD_MS = 500;
let lastDayPress = 0;
const openDay = (date: string) => {
  const now = Date.now();
  if (now - lastDayPress < PRESS_GUARD_MS) return;
  lastDayPress = now;
  router.push({ pathname: "/screens/day", params: { date } });
};

type MonthPageProps = Month & {
  width: number;
  /** Today as a YYYY-MM-DD key, owned by the pager so it stays current. */
  todayKey: string;
};

const MonthPage = ({ year, month, width, todayKey }: MonthPageProps) => {
  const { daily } = useMonthlySavings(year, month);
  const today = parseDateKey(todayKey) ?? new Date();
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

  return (
    <View style={{ width }} className="px-[24px]">
      <View className="gap-[6px]">
        <View className="flex-row gap-[6px]">
          {WEEKDAYS.map((label, i) => (
            <TextPS
              key={i}
              className="flex-1 text-center text-background opacity-70"
            >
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
              const dayDate = new Date(year, month, day);
              const date = toDateKey(dayDate);
              const { total: dayTotal, count } = daily.get(day) ?? {
                total: 0,
                count: 0,
              };
              const fill = fillFor(dayTotal, count);
              // Today has no colour when its total is 0, so a ring marks it.
              const ringed = isToday && dayTotal === 0;
              const dateLabel = dayDate.toLocaleDateString("nb-NO", {
                weekday: "long",
                day: "numeric",
                month: "long",
              });
              return (
                <View key={d} className="flex-1 aspect-square">
                  <TouchableOpacity
                    activeOpacity={0.5}
                    disabled={isFuture}
                    accessibilityRole="button"
                    accessibilityLabel={
                      count > 0
                        ? `${dateLabel}, ${formatKroner(dayTotal)}`
                        : `${dateLabel}, ingen transaksjoner`
                    }
                    onPress={() => openDay(date)}
                    className={`flex-1 rounded-[10px] ${isFuture ? "opacity-40" : ""}`}
                    style={{
                      backgroundColor: fill,
                      borderWidth: ringed ? 2 : 0,
                      borderColor: TODAY_RING,
                    }}
                  />
                </View>
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
};

const MonthSummary = ({ year, month }: Month) => {
  const { total, error, loading } = useMonthlySavings(year, month);
  const monthName = new Date(year, month, 1).toLocaleDateString("nb-NO", {
    month: "long",
    year: year === new Date().getFullYear() ? undefined : "numeric",
  });

  return (
    <View className="flex-row justify-between px-[24px] pt-[12px]">
      <TextP className="text-background opacity-70">
        {capitalizeFirst(monthName)}
      </TextP>
      {error ? (
        <TextP className="text-background">Kunne ikke laste</TextP>
      ) : (
        <TextP className="font-medium text-background">
          {loading ? "–" : formatKroner(total)}
        </TextP>
      )}
    </View>
  );
};

export const SavingsHeatmap = () => {
  // `page` is state rather than a ref because it seeds the list's
  // start position whenever the list is remounted.
  const [{ months, page, todayKey }, setPager] = useState(() => {
    const initial = buildMonths();
    return {
      months: initial,
      page: initial.length - 1,
      todayKey: toDateKey(new Date()),
    };
  });
  const [width, setWidth] = useState(0);
  const lastMonth = monthKey(months[months.length - 1]);
  // The list remounts on a new width or month list, so the page offset is
  // recalculated instead of keeping a stale scroll position.
  const listKey = `${width}-${lastMonth}`;
  // The page last reported by the mounted list. Scroll events arrive faster
  // than renders, so `page` from state is too old to compare against.
  const reported = useRef<{ listKey: string; page: number } | null>(null);

  // The app can stay open across midnight or a month change, so update
  // "today" and the month list whenever the screen is focused or the app
  // returns to the foreground.
  const refreshMonths = useCallback(() => {
    setPager((current) => {
      const todayKey = toDateKey(new Date());
      if (todayKey === current.todayKey) return current;
      const next = buildMonths();
      const currentLast = current.months[current.months.length - 1];
      return monthKey(next[next.length - 1]) === monthKey(currentLast)
        ? { ...current, todayKey }
        : { months: next, page: next.length - 1, todayKey };
    });
  }, []);

  useFocusEffect(refreshMonths);

  useEffect(() => {
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") refreshMonths();
    });
    return () => subscription.remove();
  }, [refreshMonths]);

  const onLayout = (e: LayoutChangeEvent) => {
    setWidth(e.nativeEvent.layout.width);
  };

  // Switches the summary as soon as a swipe passes the halfway point.
  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const next = Math.round(e.nativeEvent.contentOffset.x / width);
    if (next < 0 || next >= months.length) return;
    if (reported.current?.listKey !== listKey) {
      // A (re)mounted list can emit other offsets while it moves to its
      // start page, so ignore events until it has reported that page.
      if (next === page) reported.current = { listKey, page };
      return;
    }
    if (next === reported.current.page) return;
    reported.current.page = next;
    setPager((current) => ({ ...current, page: next }));
    Haptics.selectionAsync();
  };

  return (
    <View onLayout={onLayout}>
      {width > 0 && (
        <FlatList
          key={listKey}
          data={months}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          initialScrollIndex={page}
          getItemLayout={(_, index) => ({
            length: width,
            offset: width * index,
            index,
          })}
          keyExtractor={monthKey}
          // Re-renders the visible pages when the day changes.
          extraData={todayKey}
          renderItem={({ item }) => (
            <MonthPage {...item} width={width} todayKey={todayKey} />
          )}
          onScroll={onScroll}
          scrollEventThrottle={16}
          windowSize={3}
          initialNumToRender={1}
        />
      )}
      {/* The key remounts the summary, so it never shows another month's total. */}
      <MonthSummary key={monthKey(months[page])} {...months[page]} />
    </View>
  );
};
