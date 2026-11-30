import { PILL_HEIGHT, PILL_RADIUS, ScrubPills } from "@/components/scrubPills";
import type { BottomTabBarProps } from "expo-router/js-tabs";
import { StyleSheet, View } from "react-native";
import { useCSSVariable } from "uniwind";

function paint(value: string | number | undefined, fallback: string) {
  return typeof value === "string" && value.length > 0 ? value : fallback;
}

const ISLAND_INSET = 5;
const ISLAND_HEIGHT = PILL_HEIGHT + ISLAND_INSET * 2;

export function TabIsland({
  state,
  descriptors,
  emitter,
  navigateToTab,
}: BottomTabBarProps) {
  const routes = state.routes;
  const [surface, pill, text, textOnPill] = useCSSVariable([
    "--color-nav",
    "--color-nav-pill",
    "--color-nav-text",
    "--color-nav-text-active",
  ]);

  const items = routes.map((route) => {
    const { options } = descriptors[route.key];
    return typeof options.tabBarLabel === "string"
      ? options.tabBarLabel
      : (options.title ?? route.name);
  });

  const trackColor = paint(surface, "#E6F0DA");
  const pillColor = paint(pill, "#1A261A");
  const textColor = paint(text, "#191923");
  const activeTextColor = paint(textOnPill, "#E6F0DA");

  const goToIndex = (index: number) => {
    const route = routes[index];
    if (!route || state.index === index) return;

    const event = emitter.emit({
      type: "tabPress",
      target: route.key,
      canPreventDefault: true,
    });

    if (!event.defaultPrevented) {
      navigateToTab(route.key);
    }
  };

  return (
    <View style={styles.wrap} pointerEvents="box-none">
      <View style={[styles.island, { backgroundColor: trackColor }]}>
        <ScrubPills
          items={items}
          index={state.index}
          onIndexChange={goToIndex}
          trackColor={trackColor}
          pillColor={pillColor}
          textColor={textColor}
          activeTextColor={activeTextColor}
          height={PILL_HEIGHT}
          radius={PILL_RADIUS}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: "absolute",
    left: 45,
    right: 45,
    bottom: 43,
  },
  island: {
    height: ISLAND_HEIGHT,
    borderRadius: PILL_RADIUS,
    padding: ISLAND_INSET,
    overflow: "hidden",
  },
});
