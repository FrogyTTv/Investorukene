import StyledScrollView from "@/components/styledScrollview";
import { Heatmap, type HeatmapDay } from "@/components/heatmap";
import { TextH2, TextH3 } from "@/components/textSystem";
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
      <StyledScrollView stickyHeader={true}>
        <View className="pt-[10px] pb-[17px] bg-background">
          <TextH2>Hjem</TextH2>
        </View>
        <TextH3 className="mb-3">Pengekartet</TextH3>
        <Heatmap days={days} />
      </StyledScrollView>
    </StyledSafeAreaView>
  );
}
