import { ProgressbarNum, ProgressbarPer } from "@/components/overviewComps";
import StyledScrollView from "@/components/styledScrollview";
import { useReload } from "@/hooks/useReload";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Button, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { withUniwind } from "uniwind";

const StyledSafeAreaView = withUniwind(SafeAreaView);

// Placeholder for real data loading (database, API, ...).
const fetchData = async () => new Date();

export default function Home() {
  const { isReloading } = useReload();
  const [lastRefreshed, setLastRefreshed] = useState(() => new Date());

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
          {/* <TextH2>Hjem</TextH2> */}
          <View className="gap-2">
            <ProgressbarNum title="Kroner samlet" value={15000} total={20000} />
            <ProgressbarPer title="Kroner samlet" value={5000} total={20000} />
          </View>
          <Button
            onPress={() => {
              router.push("/screens/details");
            }}
            title="Hello BTN"
          />
        </View>
      </StyledScrollView>
    </StyledSafeAreaView>
  );
}
