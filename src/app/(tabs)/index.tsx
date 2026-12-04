import { SavingsHeatmap } from "@/components/savingsHeatmap";
import { Shortcuts } from "@/components/shortcuts";
import StyledScrollView from "@/components/styledScrollview";
import { TextH2 } from "@/components/textSystem";
import { useReload } from "@/hooks/useReload";
import { useFocusEffect } from "expo-router";
import { setStatusBarStyle } from "expo-status-bar";
import { useCallback, useEffect, useState } from "react";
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

  // The blue header needs light status bar icons, but only on this tab.
  useFocusEffect(
    useCallback(() => {
      setStatusBarStyle("light");
      return () => setStatusBarStyle("dark");
    }, []),
  );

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
      <StyledScrollView stickyHeader={true} refreshOffset={insets.top}>
        {/* Bleeds past the scroll padding and under the status bar. */}
        <View
          className="-mx-[24px] px-[24px] pb-[17px] bg-brand"
          style={{ paddingTop: insets.top + 10 }}
        >
          {/* Fills the iOS pull-to-refresh overscroll area above the header. */}
          <View className="absolute left-0 right-0 bottom-full h-[1000px] bg-brand" />
          <TextH2 className="text-background">Oversikt</TextH2>
        </View>
        <View className="-mx-[24px] bg-brand rounded-b-[27px] pb-[24px]">
          <SavingsHeatmap />
        </View>
        <View className="pt-[45px] pb-[17px] bg-background gap-[30px]">
          <Shortcuts />
          {/* TODO: replace the placeholder numbers with real data. */}
          {/* <View className="gap-2">
            <ProgressbarNum title="Kroner samlet" value={15000} total={20000} />
            <ProgressbarPer title="Andel av mål" value={5000} total={20000} />
          </View> */}
        </View>
      </StyledScrollView>
    </StyledSafeAreaView>
  );
}
