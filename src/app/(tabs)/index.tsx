import { ActionButton } from "@/components/actionButton";
import { Heatmap, type HeatmapDay } from "@/components/heatmap";
import { ProgressRow } from "@/components/progressRow";
import { StatCard } from "@/components/statCard";
import StyledScrollView from "@/components/styledScrollview";
import { useReload } from "@/hooks/useReload";
import { useEffect, useState } from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { withUniwind } from "uniwind";

const StyledSafeAreaView = withUniwind(SafeAreaView);

// Placeholder for real data loading (database, API, ...).
const fetchData = async () => new Date();

// Placeholder days for the heatmap until real transactions exist.
const makeSampleDays = (): HeatmapDay[] => {
  const today = new Date();
  return Array.from({ length: 182 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - index);
    const amount = Math.round(
      Math.sin(index * 1.7) * 600 + Math.cos(index) * 300,
    );
    return { date, amount: index % 5 === 3 ? 0 : amount };
  });
};

export default function Home() {
  const { isReloading } = useReload();
  const [lastRefreshed, setLastRefreshed] = useState(() => new Date());
  const [days] = useState(makeSampleDays);

  useEffect(() => {
    if (isReloading) {
      fetchData().then(setLastRefreshed);
    }
  }, [isReloading]);

  return (
    <StyledSafeAreaView
      edges={["top", "left", "right"]}
      className="flex-1 bg-background"
    >
      <StyledScrollView>
        {/* Lavender band behind the heatmap, edge to edge. */}
        <View className="-mx-6 px-4 pt-10 pb-6 bg-brand-wash rounded-b-[27px]">
          <Heatmap days={days} />
        </View>

        <View className="flex-row justify-center gap-8 mt-8">
          <ActionButton icon="+" label="Legg til" />
          <ActionButton icon="◐" label="Budsjett" />
          <ActionButton icon="⇅" label="Aktivitet" />
        </View>

        {/* Sample numbers until real data exists. */}
        <View className="gap-5 mt-8">
          <ProgressRow
            label="Kroner samlet"
            value="15 000 / 20 000"
            progress={15000 / 20000}
          />
          <ProgressRow
            label="Dager til lønning"
            value="12 dager igjen"
            progress={0.5}
          />
        </View>

        <View className="flex-row gap-3 mt-8">
          <StatCard title="Saldo" value="300kr" />
          <StatCard title="Spart i August" value="467kr" />
        </View>
      </StyledScrollView>
    </StyledSafeAreaView>
  );
}
