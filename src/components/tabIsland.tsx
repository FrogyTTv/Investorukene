import { PILL_HEIGHT, PILL_RADIUS, ScrubPills } from "@/components/scrubPills";
import { paint } from "@/utils/paint";
import type { BottomTabBarProps } from "expo-router/js-tabs";
import { StyleSheet, View } from "react-native";
import { useCSSVariable } from "uniwind";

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
    "--color-brand", // Blue tab bar from the home design.
    "--color-nav-pill",
    "--color-nav-text",
    "--color-brand",
  ]);

  const items = routes.map((route) => {
    const { options } = descriptors[route.key];
    return typeof options.tabBarLabel === "string"
      ? options.tabBarLabel
      : (options.title ?? route.name);
  });

  const trackColor = paint(surface, "#2d4feb");
  const pillColor = paint(pill, "#ffffff");
  const textColor = paint(text, "#ffffff");
  const activeTextColor = paint(textOnPill, "#2d4feb");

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
