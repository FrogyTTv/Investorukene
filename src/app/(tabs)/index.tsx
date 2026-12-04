import { ProgressbarNum, ProgressbarPer } from "@/components/overviewComps";
import { SavingsHeatmap } from "@/components/savingsHeatmap";
import StyledScrollView from "@/components/styledScrollview";
import { useReload } from "@/hooks/useReload";
import { useEffect, useState } from "react";
import { View } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { withUniwind } from "uniwind";

const StyledSafeAreaView = withUniwind(SafeAreaView);

// Placeholder for real data loading (database, API, ...).
const fetchData = async () => new Date();

export default function Home() {
  const { isReloading } = useReload();
  const [lastRefreshed, setLastRefreshed] = useState(() => new Date());
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (isReloading) {
      fetchData().then(setLastRefreshed);
    }
  }, [isReloading]);

  return (
    <StyledSafeAreaView
      edges={["left", "right"]}
      className="flex-1 bg-background"
    >
      <StyledScrollView stickyHeader={false}>
        {/* Bleeds past the scroll padding and under the status bar. */}
        <View
          className="-mx-[24px] bg-surface rounded-b-[27px] pb-[24px]"
          style={{ paddingTop: insets.top + 10 }}
        >
          {/* Fills the iOS pull-to-refresh overscroll area above the panel. */}
          <View className="absolute left-0 right-0 bottom-full h-[1000px] bg-surface" />
          <SavingsHeatmap />
        </View>
        <View className="pt-[18px] pb-[17px] bg-background">
          <View className="gap-2">
            <ProgressbarNum title="Kroner samlet" value={15000} total={20000} />
            <ProgressbarPer title="Kroner samlet" value={5000} total={20000} />
          </View>
          {/* <Button
            onPress={() => {
              router.push("/screens/details");
            }}
            title="Hello BTN"
          /> */}
        </View>
      </StyledScrollView>
    </StyledSafeAreaView>
  );
}
