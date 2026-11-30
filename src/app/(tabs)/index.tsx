import StyledScrollView from "@/components/styledScrollview";
import { TextH2 } from "@/components/textSystem";
import { useReload } from "@/hooks/useReload";
import { useEffect, useState } from "react";
import { View } from "react-native";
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
          <TextH2>Hjem</TextH2>
        </View>
      </StyledScrollView>
    </StyledSafeAreaView>
  );
}
