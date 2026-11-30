import { TabIsland } from "@/components/tabIsland";
import { Tabs } from "expo-router/js-tabs";

export default function TabLayout() {
  return (
    <Tabs tabBar={(props) => <TabIsland {...props} />}>
      <Tabs.Screen
        name="index"
        options={{ title: "Hjem", headerShown: false }}
      />
      <Tabs.Screen
        name="explore"
        options={{ title: "Aktivitet", headerShown: false }}
      />
      <Tabs.Screen
        name="profile"
        options={{ title: "Profil", headerShown: false }}
      />
    </Tabs>
  );
}
